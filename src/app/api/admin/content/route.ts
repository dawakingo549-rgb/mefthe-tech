import { requireAdminRequest } from "@/lib/admin-auth";
import {
  readContentOverrides,
  writeContentOverrides,
} from "@/lib/admin-store";

export async function GET() {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  const content = await readContentOverrides();
  return Response.json(
    { ok: true, content },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function PUT(request: Request) {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  try {
    const payload =
      body && typeof body === "object" && "content" in body
        ? (body as { content: unknown }).content
        : body;
    const saved = await writeContentOverrides(payload as never);
    return Response.json({ ok: true, content: saved });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to save site content overrides." },
      { status: 500 },
    );
  }
}

export async function DELETE() {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  try {
    await writeContentOverrides({});
    return Response.json({ ok: true, content: {} });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to reset site content overrides." },
      { status: 500 },
    );
  }
}
