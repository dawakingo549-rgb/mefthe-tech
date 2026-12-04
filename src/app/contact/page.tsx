import type { Metadata } from "next";

import { ContactPage } from "@/components/site/contact-page";

export const metadata: Metadata = {
  title: "Contact | Mefthe Tech",
  description:
    "Send a project inquiry to Mefthe Tech. Reach our engineering team in Addis Ababa, Ethiopia.",
};

export default function ContactRoute() {
  return <ContactPage />;
}
