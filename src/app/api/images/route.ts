import { readImageOverrides } from "@/lib/admin-store";

export async function GET() {
  const images = await readImageOverrides();
  return Response.json(images, {
    headers: { "Cache-Control": "no-store" },
  });
}
