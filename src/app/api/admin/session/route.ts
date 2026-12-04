import { connection } from "next/server";

import { getAdminSession, isAdminConfigured } from "@/lib/admin-auth";

export async function GET() {
  await connection();
  const configured = isAdminConfigured();
  if (!configured) {
    return Response.json(
      { authenticated: false, configured: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const session = await getAdminSession();
  return Response.json(
    {
      authenticated: Boolean(session),
      configured: true,
      ...(session ? { expiresAt: session.exp } : {}),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
