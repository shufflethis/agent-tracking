import type { Metadata } from "next";
import FaqPageView from "@/components/FaqPageView";
import { FAQ_PAGE_COPY } from "@/lib/faq-page";
import { alternatesForLocale } from "@/lib/i18n";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: FAQ_PAGE_COPY.de.metaTitle,
  description: FAQ_PAGE_COPY.de.metaDescription,
  alternates: alternatesForLocale("/faq", "de"),
};

export default function Page() {
  return <FaqPageView locale="de" />;
}
