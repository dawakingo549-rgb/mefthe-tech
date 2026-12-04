import { requireAdminRequest } from "@/lib/admin-auth";
import {
  isValidInquiryStatus,
  readInquiries,
  writeInquiries,
} from "@/lib/inquiries-store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  const { id } = await context.params;

  let body: { status?: unknown; adminNote?: unknown };
  try {
    body = (await request.json()) as { status?: unknown; adminNote?: unknown };
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  if (body.status !== undefined && !isValidInquiryStatus(body.status)) {
    return Response.json(
      { ok: false, error: "Invalid inquiry status." },
      { status: 400 },
    );
  }

  if (
    body.adminNote !== undefined &&
    (typeof body.adminNote !== "string" || body.adminNote.length > 2000)
  ) {
    return Response.json(
      { ok: false, error: "Admin note must be 2,000 characters or fewer." },
      { status: 400 },
    );
  }

  try {
    const records = await readInquiries();
    const index = records.findIndex((item) => item.id === id);
    if (index === -1) {
      return Response.json(
        { ok: false, error: "Inquiry not found." },
        { status: 404 },
      );
    }

    const current = records[index];
    const nextNote =
      body.adminNote !== undefined ? body.adminNote.trim() : current.adminNote;
    const updated = {
      ...current,
      ...(body.status !== undefined ? { status: body.status } : {}),
      ...(nextNote ? { adminNote: nextNote } : {}),
      updatedAt: new Date().toISOString(),
    };
    if (body.adminNote !== undefined && !nextNote) {
      delete updated.adminNote;
    }

    const nextRecords = [...records];
    nextRecords[index] = updated;
    await writeInquiries(nextRecords);

    return Response.json({ ok: true, inquiry: updated });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to update inquiry." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  const { id } = await context.params;

  try {
    const records = await readInquiries();
    const filtered = records.filter((item) => item.id !== id);
    if (filtered.length === records.length) {
      return Response.json(
        { ok: false, error: "Inquiry not found." },
        { status: 404 },
      );
    }

    await writeInquiries(filtered);
    return Response.json({ ok: true, id });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to delete inquiry." },
      { status: 500 },
    );
  }
}
