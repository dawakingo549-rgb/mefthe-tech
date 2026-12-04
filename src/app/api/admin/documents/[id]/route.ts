import { requireAdminRequest } from "@/lib/admin-auth";
import { deleteDocument, readDocument } from "@/lib/documents-store";

function contentDisposition(kind: "inline" | "attachment", name: string): string {
  const ascii = name.replace(/[^\x20-\x7e]/g, "_").replace(/"/g, "");
  return `${kind}; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(name)}`;
}

// View (default) or download (?download=1)
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  const { id } = await context.params;
  const found = await readDocument(id);
  if (!found) {
    return Response.json(
      { ok: false, error: "Document not found." },
      { status: 404 },
    );
  }

  const { record, data } = found;
  const wantsDownload = new URL(request.url).searchParams.get("download") === "1";
  const disposition = record.inline && !wantsDownload ? "inline" : "attachment";

  return new Response(new Uint8Array(data), {
    status: 200,
    headers: {
      "Content-Type": record.mimeType,
      "Content-Length": String(data.byteLength),
      "Content-Disposition": contentDisposition(disposition, record.name),
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  const { id } = await context.params;
  try {
    const removed = await deleteDocument(id);
    if (!removed) {
      return Response.json(
        { ok: false, error: "Document not found." },
        { status: 404 },
      );
    }
    return Response.json({ ok: true, id });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to delete the document." },
      { status: 500 },
    );
  }
}
