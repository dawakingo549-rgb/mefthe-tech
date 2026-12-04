import { requireAdminRequest } from "@/lib/admin-auth";
import { INQUIRY_STATUSES, readInquiries } from "@/lib/inquiries-store";

export async function GET() {
  const denied = await requireAdminRequest();
  if (denied) return denied;

  try {
    const records = await readInquiries();
    const sorted = [...records].sort((a, b) =>
      b.submittedAt.localeCompare(a.submittedAt),
    );

    const counts: Record<string, number> = { all: sorted.length };
    for (const status of INQUIRY_STATUSES) {
      counts[status] = 0;
    }
    for (const record of sorted) {
      counts[record.status] = (counts[record.status] ?? 0) + 1;
    }

    return Response.json(
      { ok: true, inquiries: sorted, counts },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      { ok: false, error: "Failed to load inquiries." },
      { status: 500 },
    );
  }
}
