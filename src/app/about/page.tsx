import type { Metadata } from "next";

import { AboutPage } from "@/components/site/about-page";

export const metadata: Metadata = {
  title: "About Us | Mefthe Tech",
  description:
    "Meet the seven founders behind Mefthe Tech and explore our story, values, engineering process, and company culture.",
};

export default function AboutRoute() {
  return <AboutPage />;
}
