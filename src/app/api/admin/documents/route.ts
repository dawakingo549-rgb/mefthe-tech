import { requireAdminRequest } from "@/lib/admin-auth";
import {
  MAX_DOCUMENT_BYTES,
  listDocuments,
  saveDocument,
  validateDocument,
} from "@/lib/documents-store";

export async function GET() {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  try {
    const documents = await listDocuments();
    return Response.json(
      { ok: true, documents },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      { ok: false, error: "Failed to load documents." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_DOCUMENT_BYTES + 512 * 1024) {
    return Response.json(
      { ok: false, error: "File is larger than the 8 MB limit." },
      { status: 413 },
    );
  }

  let file: FormDataEntryValue | null = null;
  try {
    const form = await request.formData();
    file = form.get("file");
  } catch {
    return Response.json(
      { ok: false, error: "Invalid upload request." },
      { status: 400 },
    );
  }

  if (!(file instanceof File)) {
    return Response.json(
      { ok: false, error: "Choose a file to upload." },
      { status: 400 },
    );
  }
  if (file.size > MAX_DOCUMENT_BYTES) {
    return Response.json(
      { ok: false, error: "File is larger than the 8 MB limit." },
      { status: 413 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const checked = validateDocument(file.name, buffer);
  if ("error" in checked) {
    return Response.json({ ok: false, error: checked.error }, { status: 400 });
  }

  try {
    const document = await saveDocument(file.name, buffer, checked);
    return Response.json({ ok: true, document }, { status: 201 });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to save the document." },
      { status: 500 },
    );
  }
}
