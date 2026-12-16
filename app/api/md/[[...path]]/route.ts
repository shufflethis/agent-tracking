import { ENTRIES } from "@/lib/changelog";
import { faqPageMarkdown } from "@/lib/faq-page";
import { guideBySlug, guides } from "@/lib/guides";
import { homeContent } from "@/lib/home-content";
import { CONNECT_CLAUDE, DOCTOR_COMMAND } from "@/lib/agents/format";
import { claudeSetupPrompt, GUARD_EXAMPLE, WRAP_CRON } from "@/lib/agents/setup";
import { GITHUB_URL, SITE_HOST, SITE_ORIGIN } from "@/lib/site";
import type { DashLang } from "@/lib/tracking/copy";
import { snippetFor } from "@/lib/tracking/snippet";

export const revalidate = 3600;

const HEADERS = { "content-type": "text/markdown; charset=utf-8", vary: "Accept", "cache-control": "public, max-age=3600" };

const rows = (r: { k: string; t: string; d: string }[]) => r.map((x) => `- **${x.k}: ${x.t}.** ${x.d}`).join("\n");

/** The home page: monitoring your own agents. */
function home(lang: DashLang): string {
  const de = lang === "de";
  const base = de ? "/de" : "";
  return [
    `# ${de ? "Agent Tracking: Was macht dein Agent gerade?" : "Agent Tracking: what's your agent doing right now?"}`,
    "",
    de
      ? "> Claude-Code-Sessions, Cron-Jobs und eigene Agents in einer Liste: hängende, fehlende, gescheiterte Läufe und Fehlerschleifen, Session-Timelines, Morgen-Briefing in deiner Zeitzone und Meldungen. Keine Prompts, keine Tool-Ausgaben. Kostenlos für 5 Agents, Open Source."
      : "> Claude Code sessions, cron jobs and your own agents on one list: stuck, missing, failed and looping runs, session timelines, a morning briefing in your local time zone and alerts. No prompts, no tool output. Free for 5 agents, open source.",
    "",
    `## ${de ? "Verbinden" : "Connect"}`,
    "",
    "```sh", CONNECT_CLAUDE, "```",
    "",
    de ? "Oder diesen Prompt in Claude Code einfügen:" : "Or paste this prompt into Claude Code:",
    "",
    "```text", claudeSetupPrompt(lang), "```",
    "",
    `${de ? "KI-Agenten auf deiner Website" : "AI agents on your website"}: ${SITE_ORIGIN}${base}/websites · Changelog: ${SITE_ORIGIN}${base}/changelog · ${de ? "Doku" : "Docs"}: ${SITE_ORIGIN}${base}/docs#agent-monitoring · Code: ${GITHUB_URL}`,
    "",
  ].join("\n");
}

function websites(lang: DashLang): string {
  const c = homeContent(lang);
  const base = lang === "de" ? "/de/websites" : "/websites";
  return [
    `# ${lang === "de" ? "Agent Tracking: KI-Agenten-Analytics für Websites" : "Agent Tracking: AI agent analytics for websites"}`,
    "",
    `> ${c.definition}`,
    "",
    c.definitionMore,
    "",
    `Source: ${SITE_ORIGIN}${base} · ${lang === "de" ? "Doku" : "Docs"}: ${SITE_ORIGIN}${lang === "de" ? "/de" : ""}/docs · Guides: ${SITE_ORIGIN}${lang === "de" ? "/de" : ""}/guides · Code: ${GITHUB_URL}`,
    "",
    `## ${c.notTitle}`, "", c.notDek, "", rows(c.not), "",
    `## ${c.seesTitle}`, "", rows(c.sees), "", c.seesScore, "",
    `## ${c.fightTitle}`, "", c.fightDek, "", rows(c.fight), "",
    `## ${c.whoTitle}`, "", rows(c.who), "",
    `## ${c.useTitle}`, "", c.useDek, "", rows(c.use), "",
    `## ${c.whyTitle}`, "", c.whyDek, "",
    `| | ${c.compareHead.us} | ${c.compareHead.analytics} | ${c.compareHead.cdn} | ${c.compareHead.logs} | ${c.compareHead.saas} |`,
    "| --- | --- | --- | --- | --- | --- |",
    ...c.compare.map((r) => `| ${r.label} | ${r.us} | ${r.analytics} | ${r.cdn} | ${r.logs} | ${r.saas} |`),
    "",
    `## ${c.euTitle}`, "", rows(c.eu), "",
    `## ${c.valueTitle}`, "", rows(c.value), "",
    `## ${lang === "de" ? "Installation" : "Install"}`, "", "```html", snippetFor("example.com"), "```", "",
    `## ${c.faqTitle}`, "", ...c.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ].join("\n");
}

function guide(lang: DashLang, slug: string): string | null {
  const g = guideBySlug(lang, slug);
  if (!g) return null;
  const base = lang === "de" ? "/de/guides" : "/guides";
  return [
    `# ${g.question}`, "", `> ${g.summary}`, "", `Source: ${SITE_ORIGIN}${base}/${g.slug} · ${lang === "de" ? "Stand" : "Updated"} ${g.updated}`, "",
    ...g.sections.flatMap((s) => [`## ${s.h}`, "", ...s.p.flatMap((p) => [p, ""]), ...(s.code ? ["```" + (s.codeLang ?? ""), s.code, "```", ""] : [])]),
    `## ${lang === "de" ? "Kurz gefragt" : "In short"}`, "", ...g.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ].join("\n");
}

function guideIndex(lang: DashLang): string {
  const base = lang === "de" ? "/de/guides" : "/guides";
  return [`# ${lang === "de" ? "Guides: KI-Agenten auf der Website messen" : "Guides: how to measure AI agents on your website"}`, "", ...guides(lang).map((g) => `- [${g.question}](${SITE_ORIGIN}${base}/${g.slug}): ${g.summary}`)].join("\n");
}

function docs(lang: DashLang): string {
  const c = homeContent(lang);
  const de = lang === "de";
  return [
    `# ${de ? "Agent Tracking Dokumentation" : "Agent Tracking documentation"}`, "",
    de
      ? "> Eigene KI-Agenten überwachen (Claude Code, Cron-Jobs, OpenTelemetry-Traces, lokale Loop-Bremse) und KI-Agenten auf deiner Website messen."
      : "> Monitor your own AI agents (Claude Code sessions, cron jobs, OpenTelemetry traces, local loop circuit breaker) and measure AI agents on your website.",
    "",
    `Full text: ${SITE_ORIGIN}${de ? "/de/docs" : "/docs"} · Everything on one page: ${SITE_ORIGIN}/llms-full.txt`, "",
    `## ${de ? "Eigene Agents überwachen (#agent-monitoring)" : "Monitor your own agents (#agent-monitoring)"}`, "",
    "```sh",
    CONNECT_CLAUDE,
    DOCTOR_COMMAND,
    GUARD_EXAMPLE,
    WRAP_CRON,
    "```", "",
    de
      ? "Sendet nur Lebenszyklus-Events, Tool-Namen und Erfolg/Fehlschlag — niemals Prompts, Antworten, Tool-Ein-/Ausgaben oder Dateiinhalte. Kostenlos bis 5 Agents; Pro ($9/Monat oder $90/Jahr) für bis zu 50 Agents, Slack/Discord/Telegram/Webhook-Alerts, Loop-/Drift-Signale und OTLP."
      : "Sends lifecycle events, tool names and pass/fail only — never prompts, completions, tool inputs/outputs or file contents. Free for up to 5 agents; Pro ($9/month or $90/year) adds up to 50 agents, Slack/Discord/Telegram/webhook alerts, loop/drift signals and OTLP.",
    "",
    `## ${de ? "Website-Installation" : "Website installation"}`, "", "```html", snippetFor("example.com"), "```", "",
    de
      ? "Site im Dashboard anlegen, Snippet installieren und prüfen. Unterstützte Browser-WebMCP-Aufrufe werden beobachtet; data-agent-goal markiert nur einen Versuch. Server-Logs liefern getrennte Crawler-Belege, Server-Abschlussbelege brauchen eine eigene Integration und einen Site-Schreibzugang."
      : "Add the site in the dashboard, install and verify the snippet. Supported browser WebMCP calls are observed; data-agent-goal marks an attempt only. Server logs provide separate crawler evidence, and confirmed outcomes require a site-server integration with its own write credential.",
    "",
    "## Fleet & Stats API and MCP", "",
    `- GET ${SITE_ORIGIN}/api/agents/fleet with Authorization: Bearer <token> (health, latest runs and signals of your monitored agents)`,
    `- GET ${SITE_ORIGIN}/api/stats/{domain}?days=30 with Authorization: Bearer <token>`,
    `- GET ${SITE_ORIGIN}/api/stats lists the token's sites; GET ${SITE_ORIGIN}/api/export/{domain} is CSV`,
    `- MCP: POST ${SITE_ORIGIN}/api/mcp, tools get_fleet_status and get_agent_stats · card ${SITE_ORIGIN}/.well-known/mcp.json · OpenAPI ${SITE_ORIGIN}/openapi.json`,
    "",
    `## ${c.seesTitle}`, "", rows(c.sees),
  ].join("\n");
}

function changelog(lang: DashLang): string {
  const de = lang === "de";
  return [
    `# ${de ? "Agent Tracking Changelog" : "Agent Tracking changelog"}`,
    "",
    ...ENTRIES.flatMap((e) => [
      `## ${e.date} · ${e.title[lang]}`,
      "",
      e.body[lang],
      "",
      ...(e.points ? [...e.points[lang].map((p) => `- ${p}`), ""] : []),
      ...(e.how?.terminal ? ["```sh", e.how.terminal, "```", ""] : []),
    ]),
  ].join("\n");
}

export async function GET(_request: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path: segments } = await params;
  const path = "/" + (segments ?? []).join("/");
  let body: string | null = null;
  if (path === "/" || path === "/home") body = home("en");
  else if (path === "/de") body = home("de");
  else if (path === "/websites") body = websites("en");
  else if (path === "/de/websites") body = websites("de");
  else if (path === "/docs") body = docs("en");
  else if (path === "/de/docs") body = docs("de");
  else if (path === "/changelog") body = changelog("en");
  else if (path === "/de/changelog") body = changelog("de");
  else if (path === "/faq") body = faqPageMarkdown("en");
  else if (path === "/de/faq") body = faqPageMarkdown("de");
  else if (path === "/guides") body = guideIndex("en");
  else if (path === "/de/guides") body = guideIndex("de");
  else if (path.startsWith("/guides/")) body = guide("en", path.slice("/guides/".length));
  else if (path.startsWith("/de/guides/")) body = guide("de", path.slice("/de/guides/".length));
  if (!body) return new Response(`# ${SITE_HOST}\n\nNo Markdown representation for ${path}. Start at ${SITE_ORIGIN}/llms.txt.`, { status: 404, headers: HEADERS });
  return new Response(body, { headers: HEADERS });
}
