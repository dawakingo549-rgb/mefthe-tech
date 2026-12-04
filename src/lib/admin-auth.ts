import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "mefthe_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 10;

interface SessionPayload {
  iat: number;
  exp: number;
  jti: string;
}

const failedAttempts = new Map<string, { count: number; firstAttempt: number }>();

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

export function isAdminConfigured(): boolean {
  return getAdminPassword().length > 0;
}

function getSigningSecret(): Buffer {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) {
    return createHash("sha256").update(explicit).digest();
  }
  const password = getAdminPassword();
  return createHash("sha256").update(`mefthe-admin-session:${password}`).digest();
}

function signPayload(encodedPayload: string): string {
  return createHmac("sha256", getSigningSecret())
    .update(encodedPayload)
    .digest("base64url");
}

export function verifyPassword(candidate: string): boolean {
  const configured = getAdminPassword();
  if (!configured) return false;
  const candidateHash = createHash("sha256").update(candidate).digest();
  const expectedHash = createHash("sha256").update(configured).digest();
  return timingSafeEqual(candidateHash, expectedHash);
}

export function createSessionToken(): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  const payload: SessionPayload = {
    iat: now,
    exp: expiresAt,
    jti: randomBytes(16).toString("hex"),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const signature = signPayload(encodedPayload);
  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt,
  };
}

export function verifySessionToken(
  token: string | undefined,
): SessionPayload | null {
  if (!token || !isAdminConfigured()) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;

  const expectedSignature = signPayload(encodedPayload);
  const providedBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const raw = Buffer.from(encodedPayload, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as Partial<SessionPayload>;
    if (
      typeof parsed.exp !== "number" ||
      typeof parsed.iat !== "number" ||
      typeof parsed.jti !== "string" ||
      parsed.exp <= Date.now()
    ) {
      return null;
    }
    return parsed as SessionPayload;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireAdminRequest(): Promise<Response | null> {
  if (!isAdminConfigured()) {
    return Response.json(
      {
        ok: false,
        error:
          "Admin access is disabled. Set ADMIN_PASSWORD in your server environment.",
      },
      { status: 503 },
    );
  }

  const session = await getAdminSession();
  if (!session) {
    return Response.json(
      { ok: false, error: "Authentication required. Please log in again." },
      { status: 401 },
    );
  }

  return null;
}

export function isHttpsRequest(request: Request): boolean {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0]?.trim().toLowerCase() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return process.env.NODE_ENV === "production";
  }
}

export function buildSessionCookieOptions(
  expiresAt: number,
  isHttps = process.env.NODE_ENV === "production",
) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isHttps,
    path: "/",
    expires: new Date(expiresAt),
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export function isRateLimited(ip: string): boolean {
  const record = failedAttempts.get(ip);
  if (!record) return false;
  if (Date.now() - record.firstAttempt >= RATE_LIMIT_WINDOW_MS) {
    failedAttempts.delete(ip);
    return false;
  }
  return record.count >= MAX_FAILED_ATTEMPTS;
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const existing = failedAttempts.get(ip);
  if (!existing || now - existing.firstAttempt >= RATE_LIMIT_WINDOW_MS) {
    failedAttempts.set(ip, { count: 1, firstAttempt: now });
  } else {
    failedAttempts.set(ip, {
      count: existing.count + 1,
      firstAttempt: existing.firstAttempt,
    });
  }
}

export function clearFailedLogins(ip: string): void {
  failedAttempts.delete(ip);
}
