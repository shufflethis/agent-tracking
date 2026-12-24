import type { Metadata } from "next";
import GuideIndex from "@/components/GuideIndex";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Guides: AI agent monitoring & MCP security",
  description: "Guides to monitoring Claude Code, Cursor and cron agents, auditing MCP servers and stopping runaway loops, plus measuring AI agent traffic on your website.",
  alternates: { canonical: "/guides", languages: { en: "/guides", de: "/de/guides", "x-default": "/guides" } },
};

export default function Page() {
  return <GuideIndex lang="en" />;
}
