import { requireAdminRequest } from "@/lib/admin-auth";
import {
  readImageOverrides,
  removeUploadByUrl,
  writeImageOverrides,
} from "@/lib/admin-store";

export async function DELETE() {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  try {
    const current = await readImageOverrides();
    await Promise.all(Object.values(current).map((url) => removeUploadByUrl(url)));
    await writeImageOverrides({});
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to reset all images." },
      { status: 500 },
    );
  }
}
