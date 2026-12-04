import type { Metadata } from "next";

import { ServicesPage } from "@/components/site/services-page";

export const metadata: Metadata = {
  title: "Services | Mefthe Tech",
  description:
    "Explore Mefthe Tech's web, mobile, custom software, AI, UI/UX, and technology consulting services.",
};

export default function ServicesRoute() {
  return <ServicesPage />;
}
