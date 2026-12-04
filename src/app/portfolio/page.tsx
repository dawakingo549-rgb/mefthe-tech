import type { Metadata } from "next";

import { PortfolioPage } from "@/components/site/portfolio-page";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Mefthe Tech",
  description:
    "Explore Mefthe Tech's web, mobile, AI workflow, and multi-device UI/UX engineering case studies.",
};

export default function PortfolioRoute() {
  return <PortfolioPage />;
}
