import { readAllSiteOverrides } from "@/lib/admin-store";

export async function GET() {
  const payload = await readAllSiteOverrides();
  return Response.json(payload, {
    headers: { "Cache-Control": "no-store" },
  });
}
