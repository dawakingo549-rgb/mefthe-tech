import { cookies } from "next/headers";

import {
  buildSessionCookieOptions,
  clearFailedLogins,
  createSessionToken,
  getClientIp,
  isAdminConfigured,
  isHttpsRequest,
  isRateLimited,
  recordFailedLogin,
  verifyPassword,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return Response.json(
      {
        ok: false,
        error:
          "Admin login is disabled. Set ADMIN_PASSWORD in .env.local on the server.",
      },
      { status: 503 },
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return Response.json(
      {
        ok: false,
        error: "Too many failed attempts. Please try again in 15 minutes.",
      },
      { status: 429 },
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body?.password === "string" ? body.password : "";
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  if (!password || !verifyPassword(password)) {
    recordFailedLogin(ip);
    return Response.json(
      { ok: false, error: "Incorrect admin password." },
      { status: 401 },
    );
  }

  clearFailedLogins(ip);
  const { token, expiresAt } = createSessionToken();
  const cookieStore = await cookies();
  cookieStore.set({
    ...buildSessionCookieOptions(expiresAt, isHttpsRequest(request)),
    value: token,
  });

  return Response.json({ ok: true, expiresAt });
}
