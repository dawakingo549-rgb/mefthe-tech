import type { Metadata } from "next";

import { GetStartedPage } from "@/components/site/get-started-page";

export const metadata: Metadata = {
  title: "Get Started | Mefthe Tech",
  description:
    "Scope your web, mobile, custom software, AI, or UI/UX project in three quick steps with Mefthe Tech.",
};

export default function GetStartedRoute() {
  return <GetStartedPage />;
}
