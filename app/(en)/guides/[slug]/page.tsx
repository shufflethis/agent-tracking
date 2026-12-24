import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideView from "@/components/GuideView";
import { counterpart, guideBySlug, guides } from "@/lib/guides";

export const revalidate = 3600;

/** Search snippets for guides whose question is too long, or whose summary opens too broadly, for a result page. */
const SNIPPETS: Record<string, { title: string; description: string }> = {
  "see-chatgpt-referral-traffic": {
    title: "How to check ChatGPT traffic to your website",
    description: "To check traffic from ChatGPT, filter visits by the referrer chatgpt.com or utm_source=chatgpt.com. See why GA4 undercounts it and how to track it per page.",
  },
  "claude-code-monitoring-and-stuck-sessions": {
    title: "Monitor local AI agents: Claude Code & Cursor",
    description: "Monitor local AI agents like Claude Code and Cursor with lifecycle hooks and a silence threshold that flags stuck or waiting sessions. No prompts are sent.",
  },
  "mcp-server-security-audit-and-drift": {
    title: "MCP server audit: security checks & drift",
    description: "Run an offline MCP server audit: find unpinned npx packages, cleartext http:// endpoints, inline secrets and wildcard permissions. No account needed.",
  },
};

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides("en").map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const g = guideBySlug("en", slug);
  if (!g) return {};
  const de = counterpart("en", slug);
  const snippet = SNIPPETS[g.slug];
  return {
    title: snippet?.title ?? g.question,
    description: snippet?.description ?? (g.summary.length > 158 ? g.summary.slice(0, 155).replace(/\s+\S*$/, "") + "…" : g.summary),
    alternates: { canonical: `/guides/${g.slug}`, languages: { en: `/guides/${g.slug}`, ...(de ? { de: `/de/guides/${de.slug}` } : {}), "x-default": `/guides/${g.slug}` } },
    openGraph: { title: g.question, description: g.summary, type: "article" },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const g = guideBySlug("en", slug);
  if (!g) notFound();
  return <GuideView lang="en" guide={g} />;
}
