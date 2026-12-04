import type { Metadata } from "next";

import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Update Studio | Mefthe Tech",
  description:
    "Manage Mefthe Tech website images, live content overrides, and client project inquiries.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRoute() {
  return <AdminDashboard />;
}
