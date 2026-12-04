import { requireAdminRequest } from "@/lib/admin-auth";
import {
  MAX_IMAGE_BYTES,
  detectImageExtension,
  readImageOverrides,
  removeUploadByUrl,
  saveUploadedImage,
  writeImageOverrides,
} from "@/lib/admin-store";
import { isValidImageSlot } from "@/lib/site-overrides";

const MAX_JSON_BODY_BYTES = 8 * 1024 * 1024;
const DATA_URL_RE = /^data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/;

export async function PUT(
  request: Request,
  context: { params: Promise<{ slot: string }> },
) {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  const { slot } = await context.params;
  if (!isValidImageSlot(slot)) {
    return Response.json(
      { ok: false, error: "Invalid image slot." },
      { status: 400 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_JSON_BODY_BYTES) {
    return Response.json(
      { ok: false, error: "Upload payload exceeds 8 MB limit." },
      { status: 413 },
    );
  }

  let dataUrl = "";
  try {
    const body = (await request.json()) as { dataUrl?: unknown };
    dataUrl = typeof body?.dataUrl === "string" ? body.dataUrl : "";
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const match = DATA_URL_RE.exec(dataUrl);
  if (!match) {
    return Response.json(
      { ok: false, error: "Please upload a valid JPG, PNG, or WebP image." },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(match[1], "base64");
  if (buffer.length > MAX_IMAGE_BYTES) {
    return Response.json(
      { ok: false, error: "Image exceeds the 5 MB size limit." },
      { status: 413 },
    );
  }

  const ext = detectImageExtension(buffer);
  if (!ext) {
    return Response.json(
      { ok: false, error: "The uploaded file is not a valid image." },
      { status: 400 },
    );
  }

  try {
    const url = await saveUploadedImage(slot, buffer, ext);
    const current = await readImageOverrides();
    await removeUploadByUrl(current[slot]);
    current[slot] = url;
    await writeImageOverrides(current);

    return Response.json({ ok: true, slot, url });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to save uploaded image." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slot: string }> },
) {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  const { slot } = await context.params;
  if (!isValidImageSlot(slot)) {
    return Response.json(
      { ok: false, error: "Invalid image slot." },
      { status: 400 },
    );
  }

  try {
    const current = await readImageOverrides();
    await removeUploadByUrl(current[slot]);
    delete current[slot];
    await writeImageOverrides(current);

    return Response.json({ ok: true, slot });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to reset image slot." },
      { status: 500 },
    );
  }
}
