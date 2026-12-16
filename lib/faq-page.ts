import { AGENT_PLANS, AGENT_PRO_PRICE } from "@/lib/agents/plans";
import { CONTACT_EMAIL, GITHUB_URL, LEGAL, SITE_ORIGIN } from "@/lib/site";
import { AGENT_EVENT_RETENTION_DAYS, RAW_RETENTION_DAYS } from "@/lib/tracking/plans";

export type FaqLocale = "en" | "de";

export type FaqItem = {
  id: string;
  q: string;
  a: string;
};

export type FaqGroup = {
  id: string;
  title: string;
  items: FaqItem[];
};

export type FaqPageCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  dek: string;
  updatedLabel: string;
  jumpLabel: string;
  homeLabel: string;
  crumbLabel: string;
  ctaTitle: string;
  ctaText: string;
  ctaDemo: string;
  ctaDocs: string;
  ctaGithub: string;
  groups: FaqGroup[];
};

const freeAgents = AGENT_PLANS.free.agents;
const proAgents = AGENT_PLANS.pro.agents;
const proMonth = AGENT_PRO_PRICE.month;
const proYear = AGENT_PRO_PRICE.year;

export const FAQ_PAGE_COPY: Record<FaqLocale, FaqPageCopy> = {
  en: {
    metaTitle: "FAQ: Guardrails, MCP Security, Pricing & Privacy | Agent Tracking",
    metaDescription:
      "Direct answers about agenttracking.co: local circuit breakers, MCP security audits, zero-prompt privacy, Free vs Pro ($9/mo) vs Team plans, self-hosting, and Website AI Analytics.",
    eyebrow: "Frequently asked questions",
    h1: "Agent Tracking FAQ",
    dek: "Direct answers on what Agent Tracking is (and is not), how local PreToolUse guardrails and offline MCP audits work, pricing and self-hosting under AGPL-3.0, zero-prompt GDPR compliance, and our free website analytics tool.",
    updatedLabel: "Last updated 16 December 2026",
    jumpLabel: "Jump to a section",
    homeLabel: "Home",
    crumbLabel: "FAQ",
    ctaTitle: "Try the live fleet demo or run a 100% offline audit",
    ctaText: `Explore the interactive dashboard without signing up, read the hook and CLI docs, inspect the AGPL-3.0 source code, or write to ${CONTACT_EMAIL}.`,
    ctaDemo: "Open live fleet demo",
    ctaDocs: "Read documentation",
    ctaGithub: "Source on GitHub",
    groups: [
      {
        id: "positioning",
        title: "What Agent Tracking is (and what it is not)",
        items: [
          {
            id: "what-is-agent-tracking",
            q: "What is Agent Tracking (agenttracking.co)?",
            a: "Agent Tracking is an open-source (AGPL-3.0) local circuit breaker, MCP security auditor, and zero-prompt fleet monitor for coding agents and automation jobs, including Claude Code, Cursor, Codex CLI, Gemini CLI, Google Antigravity (agy), cron jobs, and GitHub Actions. It stops runaway tool loops and destructive shell commands locally in under 2 milliseconds, audits local MCP configs for risky settings, and monitors agent runs without ever sending prompts, source code, or secrets.",
          },
          {
            id: "what-is-it-not",
            q: "What is Agent Tracking NOT (and how does it differ from similarly named tools)?",
            a: "Agent Tracking is not an LLM prompt-tracing or eval platform like Langfuse, LangSmith, or AgentOps, not employee or call-centre workforce monitoring (such as AgenTrak), not a real-estate or insurance CRM (Agent Track / AgencyTrack), not GPS or parcel tracking, and not a website bot blocker or CAPTCHA firewall. It focuses strictly on operational guardrails, MCP security/config drift, and fleet monitoring for software agents.",
          },
          {
            id: "vs-langfuse-langsmith",
            q: "How is Agent Tracking different from Langfuse, LangSmith, or AgentOps?",
            a: "Langfuse, LangSmith, and AgentOps trace prompts, model outputs, spans, and token costs from inside custom LLM applications you build. Agent Tracking watches coding agents and cron jobs from the outside, blocking runaway loops locally and tracking lifecycle status, tool names, failures, and config drift without ever seeing prompts or code. Teams can run both side by side.",
          },
          {
            id: "who-builds-it",
            q: "Who builds and operates agenttracking.co?",
            a: `Agent Tracking is built by Gorden Wuebbe (@wuebbe) and operated by ${LEGAL.name} on servers in Germany (EU). The same team builds webmcp-tool.com (Agent Readiness Score) and mcp-tool.com (fixed-price remote MCP servers).`,
          },
        ],
      },
      {
        id: "who-it-is-for",
        title: "Who it is for",
        items: [
          {
            id: "who-uses-it",
            q: "Who gets the most value from Agent Tracking?",
            a: "Three groups: solo developers and power users running Claude Code, Cursor, Codex, Gemini, Antigravity, or overnight cron jobs who want loop brakes and free Telegram/Slack alerts; CTOs, VPs of Engineering, and security teams (10 to 200 developers) who need shadow-MCP visibility and config drift alerts without GDPR prompt-leakage blockers; and DevOps or agency teams watching multi-server agent fleets.",
          },
          {
            id: "who-not-for",
            q: "Who is Agent Tracking NOT built for?",
            a: "If your main goal is debugging prompt wording, running LLM output evaluations, or inspecting full token traces inside an AI product you ship to users, Langfuse, LangSmith, or AgentOps are the right tools. Agent Tracking deliberately never sees prompts or model outputs.",
          },
        ],
      },
      {
        id: "pricing",
        title: "Pricing, Free tier & self-hosting",
        items: [
          {
            id: "free-plan-details",
            q: "What is included in the Free plan ($0 forever)?",
            a: `Free ($0 forever, no credit card) includes up to ${freeAgents} monitored agents, unlimited 100% offline agenttracking audit and local agenttracking guard protection, instant Telegram, Slack, Discord, generic webhook, and email alerts, a daily morning briefing in your local time zone, read-only API and MCP access (get_fleet_status), and ${AGENT_EVENT_RETENTION_DAYS} days of event history.`,
          },
          {
            id: "pro-plan-details",
            q: "What does Pro ($9/month or $90/year) add?",
            a: `Pro ($${proMonth}/month or $${proYear}/year, two months free, cancel anytime in the dashboard) covers up to ${proAgents} agents and adds server-side MCP and config drift alerts (CLAUDE.md, permissions, plugins), first-time tool and runaway error-loop signals, OpenTelemetry OTLP/HTTP trace ingest, and named task checks via wrap --check.`,
          },
          {
            id: "team-governance",
            q: "What is included in Team & Governance (from $99/month)?",
            a: `Team & Governance (starting at $99/month for 10 to 200 engineers, invoice billing available) provides a shared fleet console across your engineering organisation, shadow-MCP inventory and drift alerts across developer laptops, centralized guardrail policies, exportable compliance audit logs, EU hosting in Germany with DPA, and optional dedicated cloud or self-hosted onboarding. Write to ${CONTACT_EMAIL} to set up a pilot.`,
          },
          {
            id: "self-hosting-license",
            q: "Can I self-host Agent Tracking for free?",
            a: `Yes. The entire codebase (CLI, ingest, dashboard, alerts, guardrails, and website analytics) is open source under AGPL-3.0 at ${GITHUB_URL}. It runs as a single Node.js process with one SQLite database file so metadata never leaves your own network.`,
          },
        ],
      },
      {
        id: "guardrails-audit",
        title: "Local guardrails, MCP security audit & uninstall",
        items: [
          {
            id: "try-without-signup",
            q: "Can I try Agent Tracking without creating an account or uploading any data?",
            a: "Yes, in two ways: explore the live interactive fleet sandbox at /demo/fleet in your browser with no login, or run agenttracking audit and agenttracking guard locally in your terminal. Both CLI commands run 100% offline with zero network calls.",
          },
          {
            id: "how-circuit-breaker-works",
            q: "How does the local circuit breaker stop runaway loops and destructive commands?",
            a: "The PreToolUse hook evaluates your local limits on-device in under 2 milliseconds (such as --max-failures 5, --max-calls 80, --max-minutes 45, and --block-destructive on). Once a threshold trips, the next tool call is blocked locally before extra API tokens are burned or destructive shell commands run.",
          },
          {
            id: "why-resume-prompt",
            q: "Why did Agent Tracking ask me to run agenttracking resume?",
            a: "Your local guard (~/.agenttracking/guard.json) paused the session after hitting a rule: a manual agenttracking pause, consecutive failed tool calls (default 5 via agenttracking fix), the per-turn tool-call cap (default 80), or the per-turn runtime limit (default 45 minutes). Run agenttracking resume to clear the pause immediately, agenttracking guard to inspect or raise limits (for example --max-calls 200 --max-minutes 120), or agenttracking guard --reset to turn limits off.",
          },
          {
            id: "what-mcp-audit-checks",
            q: "What does agenttracking audit check, and what does agenttracking fix do?",
            a: "agenttracking audit scans local MCP and harness configs (Claude Code, Cursor, Gemini, Antigravity, .mcp.json) for unpinned npx packages without explicit versions, cleartext http:// remote endpoints, inline plaintext secret keys, unwrapped cron jobs, and blanket wildcard rules like Bash(*). Running agenttracking fix pins versions, moves inline secrets into chmod-600 ~/.agenttracking/secrets.env, and enables default guardrails while creating timestamped backups next to every edited file.",
          },
          {
            id: "existing-hooks-and-uninstall",
            q: "Does connect overwrite existing hooks, and can I uninstall cleanly?",
            a: "Existing Claude Code or Cursor hooks stay intact: connect merges only its own entries and writes a timestamped backup. To remove everything cleanly, run agenttracking disconnect all, restore any *.bak-agenttracking-* secret backups if you used agenttracking fix, uninstall the binary (for example brew uninstall agenttracking or remove ~/.local/bin/agenttracking), and delete ~/.agenttracking.",
          },
        ],
      },
      {
        id: "privacy-gdpr",
        title: "Privacy, zero-prompt architecture & GDPR",
        items: [
          {
            id: "what-data-is-sent",
            q: "What exact data is sent to the cloud, and what never leaves my machine?",
            a: `When cloud monitoring is connected, hooks send only lifecycle event types, tool names, pass/fail outcomes, project folder names, host labels, locally hashed session IDs, and SHA-256 config fingerprints plus MCP counts (and for wrapped crons: exit code, duration, and optional masked stderr). Prompts, responses, tool arguments or outputs, file contents, full file paths, transcripts, and secret values technically never leave your device. Raw agent events are deleted automatically after ${AGENT_EVENT_RETENTION_DAYS} days.`,
          },
          {
            id: "gdpr-eu-hosting",
            q: "Is Agent Tracking suitable for GDPR-strict EU engineering teams?",
            a: "Yes. Zero prompts, source code, or customer records leave developer machines, the hosted service runs on servers in Germany (EU), a Data Processing Agreement (/dpa) listing sub-processors and EU standard contractual clauses is built in, and security teams can inspect or self-host the AGPL-3.0 codebase.",
          },
        ],
      },
      {
        id: "integrations-websites",
        title: "Supported agents, API/MCP & free Website AI Analytics",
        items: [
          {
            id: "supported-agents",
            q: "Which coding agents, CI runners, and protocols are supported?",
            a: "Native non-destructive hooks support Claude Code, Cursor, Codex CLI, Gemini CLI, and Google Antigravity (agy) via connect all. Any cron job, shell script, or GitHub Actions workflow can be monitored via agenttracking wrap, and custom agents can send OpenTelemetry spans to POST /api/agents/otlp.",
          },
          {
            id: "api-and-mcp-server",
            q: "Can my AI assistant query fleet status via API or MCP?",
            a: `Yes. Authenticated read access is available through GET ${SITE_ORIGIN}/api/agents/fleet (Bearer token) and our Streamable HTTP MCP server at ${SITE_ORIGIN}/api/mcp exposing get_fleet_status, so Claude, ChatGPT, or Cursor can check which agents failed, drifted, or hung.`,
          },
          {
            id: "website-ai-analytics",
            q: "What is the free Website AI Analytics tool at /websites?",
            a: `Agent Tracking also includes a free cookieless website analytics tool at /websites. A lightweight script under 5 KB records AI assistant referrals (ChatGPT, Perplexity, Claude, Copilot, Gemini) and WebMCP tool calls without cookies or stored raw IPs (raw rows expire after ${RAW_RETENTION_DAYS} days). Optional origin log imports verify AI crawlers against published vendor IP ranges, and server receipts confirm real inquiries or bookings.`,
          },
          {
            id: "website-rankings-and-prompts",
            q: "Does the website tool improve AI search rankings or reveal exact ChatGPT prompts?",
            a: "No. Website analytics shows observed referrals, verified crawler fetches, and tool failures so your team can fix technical issues and retest flows. Neither HTTP referrers nor server logs reliably reveal the exact prompt a user typed into ChatGPT, and no measurement tool can guarantee higher AI citations.",
          },
          {
            id: "export-data",
            q: "Can I export my statistics or leave without lock-in?",
            a: "Yes. Fleet and website statistics are accessible via JSON API, MCP, and CSV export, protected reports export as JSON, and the full AGPL-3.0 application can be self-hosted on your own server anytime.",
          },
        ],
      },
    ],
  },
  de: {
    metaTitle: "FAQ: Guardrails, MCP-Sicherheit, Preise & Datenschutz | Agent Tracking",
    metaDescription:
      "Klare Antworten zu agenttracking.co: lokale Schutzbremse, MCP-Sicherheits-Audit, Zero-Prompt-Datenschutz, Free vs. Pro (9 $/Monat) vs. Team, Self-Hosting und Website-AI-Analytics.",
    eyebrow: "Häufige Fragen",
    h1: "Agent Tracking FAQ",
    dek: "Direkte Antworten dazu, was Agent Tracking ist (und was nicht), wie lokale PreToolUse-Guardrails und Offline-MCP-Audits funktionieren, zu Preisen und AGPL-3.0-Self-Hosting, Zero-Prompt-DSGVO sowie dem kostenlosen Website-Tool.",
    updatedLabel: "Stand: 16. Dezember 2026",
    jumpLabel: "Direkt zum Abschnitt",
    homeLabel: "Startseite",
    crumbLabel: "FAQ",
    ctaTitle: "Live-Demo testen oder 100 % offline prüfen",
    ctaText: `Teste das interaktive Flotten-Dashboard ohne Anmeldung, lies die Hook- und CLI-Doku, prüfe den AGPL-3.0-Quellcode oder schreib an ${CONTACT_EMAIL}.`,
    ctaDemo: "Live-Demo öffnen",
    ctaDocs: "Dokumentation lesen",
    ctaGithub: "Code auf GitHub",
    groups: [
      {
        id: "positioning",
        title: "Was Agent Tracking ist (und was nicht)",
        items: [
          {
            id: "what-is-agent-tracking",
            q: "Was ist Agent Tracking (agenttracking.co)?",
            a: "Agent Tracking ist eine Open-Source-Schutzbremse (AGPL-3.0), ein MCP-Sicherheits-Auditor und ein Zero-Prompt-Flottenmonitor für Coding-Agents und Automationen wie Claude Code, Cursor, Codex CLI, Gemini CLI, Google Antigravity (agy), Cron-Jobs und GitHub Actions. Es stoppt teure Tool-Endlosschleifen und destruktive Shell-Befehle lokal in unter 2 Millisekunden, prüft lokale MCP-Konfigurationen auf Risiken und überwacht Läufe, ohne jemals Prompts, Quellcode oder Secrets zu senden.",
          },
          {
            id: "what-is-it-not",
            q: "Was ist Agent Tracking NICHT (und wie grenzt es sich von ähnlich benannten Tools ab)?",
            a: "Agent Tracking ist keine LLM-Prompt-Tracing- oder Eval-Plattform wie Langfuse, LangSmith oder AgentOps, keine Mitarbeiter- oder Callcenter-Überwachung (wie AgenTrak), kein Immobilien- oder Versicherungs-CRM (Agent Track / AgencyTrack), kein GPS- oder Paket-Tracking und kein Bot-Blocker mit CAPTCHA-Firewall. Es löst ausschließlich lokale Schutzbremsen, MCP-Sicherheits-/Config-Drift und Betriebs-Monitoring für Software-Agenten.",
          },
          {
            id: "vs-langfuse-langsmith",
            q: "Was ist der Unterschied zu Langfuse, LangSmith oder AgentOps?",
            a: "Langfuse, LangSmith und AgentOps tracen Prompts, Antworten, Spans und Token-Kosten von innen aus eigenen LLM-Anwendungen. Agent Tracking beobachtet Coding-Agents und Cron-Jobs von außen, blockt Endlosschleifen lokal und meldet Status, Tool-Namen, Fehler und Config-Drift, ohne jemals Prompts oder Code zu sehen. Beide Ansätze ergänzen sich problemlos.",
          },
          {
            id: "who-builds-it",
            q: "Wer entwickelt und betreibt agenttracking.co?",
            a: `Agent Tracking wird von Gorden Wübbe (@wuebbe) entwickelt und von ${LEGAL.name} auf Servern in Deutschland (EU) betrieben. Dasselbe Team baut webmcp-tool.com (Agent Readiness Score) und mcp-tool.com (Festpreis-Remote-MCP-Server).`,
          },
        ],
      },
      {
        id: "who-it-is-for",
        title: "Für wen es gebaut ist",
        items: [
          {
            id: "who-uses-it",
            q: "Für wen lohnt sich Agent Tracking am meisten?",
            a: "Für drei Gruppen: Solo-Entwickler und Power-User mit Claude Code, Cursor, Codex, Gemini, Antigravity oder Nacht-Crons, die lokale Loop-Bremsen und kostenlose Telegram-/Slack-Alerts brauchen; CTOs, VP Engineering und Security-Teams (10 bis 200 Devs), die Shadow-MCPs und Config-Drift ohne DSGVO-Blocker erkennen wollen; sowie DevOps- und Agentur-Teams mit mehreren Servern und Runnern.",
          },
          {
            id: "who-not-for",
            q: "Für wen ist Agent Tracking NICHT gedacht?",
            a: "Wenn du Prompt-Formulierungen optimieren, LLM-Antworten evaluieren oder vollständige Token-Spans innerhalb deiner eigenen KI-App debuggen willst, sind Langfuse, LangSmith oder AgentOps besser geeignet. Agent Tracking sieht Prompts und Antworten absichtlich nie.",
          },
        ],
      },
      {
        id: "pricing",
        title: "Preise, Free-Plan & Self-Hosting",
        items: [
          {
            id: "free-plan-details",
            q: "Was ist im Free-Plan (0 $ dauerhaft) enthalten?",
            a: `Free (0 $ dauerhaft, ohne Kreditkarte) enthält bis zu ${freeAgents} überwachte Agents, unbegrenztes 100-%-Offline-Audit (agenttracking audit) und die lokale Schutzbremse (agenttracking guard), Sofort-Alerts über Telegram, Slack, Discord, Webhook und E-Mail, das tägliche Morgen-Briefing in deiner Zeitzone, Lese-API und MCP (get_fleet_status) sowie ${AGENT_EVENT_RETENTION_DAYS} Tage Verlauf.`,
          },
          {
            id: "pro-plan-details",
            q: "Was bietet Pro (9 $/Monat oder 90 $/Jahr)?",
            a: `Pro (${proMonth} $/Monat oder ${proYear} $/Jahr, zwei Monate gratis, jederzeit im Dashboard kündbar) deckt bis zu ${proAgents} Agents ab und ergänzt Server-Alerts bei MCP- und Config-Drift (CLAUDE.md, Berechtigungen, Plugins), Warnungen bei neuen Tools und Fehler-Loops, OpenTelemetry-OTLP-Ingest sowie benannte Task-Checks via wrap --check.`,
          },
          {
            id: "team-governance",
            q: "Was enthält Team & Governance (ab 99 $/Monat)?",
            a: `Team & Governance (ab 99 $/Monat für 10 bis 200 Entwickler, Rechnung und SEPA möglich) bietet eine gemeinsame Flotten-Konsole für die gesamte Engineering-Organisation, Shadow-MCP-Inventar und Drift-Alerts über alle Entwickler-Laptops, zentrale Guardrail-Richtlinien, exportierbare Compliance-Audit-Logs, EU-Hosting in Deutschland mit AVV sowie optional dediziertes oder Self-Hosted-Onboarding. Kontakt: ${CONTACT_EMAIL}.`,
          },
          {
            id: "self-hosting-license",
            q: "Kann ich Agent Tracking kostenlos selbst hosten?",
            a: `Ja. Der komplette Quellcode (CLI, Ingest, Dashboard, Alerts, Guardrails und Website-Analytics) ist Open Source unter AGPL-3.0 auf ${GITHUB_URL}. Alles läuft als ein Node.js-Prozess mit einer SQLite-Datei, sodass keine Metadaten dein eigenes Netz verlassen.`,
          },
        ],
      },
      {
        id: "guardrails-audit",
        title: "Lokale Schutzbremse, MCP-Audit & Deinstallation",
        items: [
          {
            id: "try-without-signup",
            q: "Kann ich Agent Tracking ohne Account und ohne Daten-Upload testen?",
            a: "Ja, auf zwei Wegen: im Browser über die interaktive Live-Demo unter /de/demo/fleet ohne Login oder lokal im Terminal mit agenttracking audit und agenttracking guard. Beide CLI-Befehle laufen 100 % offline ohne Netzwerkaufrufe.",
          },
          {
            id: "how-circuit-breaker-works",
            q: "Wie stoppt die lokale Schutzbremse Endlosschleifen und destruktive Befehle?",
            a: "Der PreToolUse-Hook prüft deine lokalen Grenzwerte direkt auf deinem Rechner in unter 2 Millisekunden (z. B. --max-failures 5, --max-calls 80, --max-minutes 45 und --block-destructive on). Bei Überschreitung wird der nächste Tool-Aufruf sofort lokal geblockt, bevor weitere API-Tokens verbrannt oder destruktive Shell-Befehle ausgeführt werden.",
          },
          {
            id: "why-resume-prompt",
            q: "Warum fordert Agent Tracking mich manchmal zu agenttracking resume auf?",
            a: "Dein lokaler Guard (~/.agenttracking/guard.json) hat die Session gestoppt, weil eine Regel gegriffen hat: eine manuelle Pause (agenttracking pause), aufeinanderfolgende Tool-Fehler (Standard 5 durch agenttracking fix), das Tool-Limit pro Turn (Standard 80) oder das Zeitlimit pro Turn (Standard 45 Minuten). Mit agenttracking resume hebst du die Sperre sofort auf, mit agenttracking guard prüfst oder erhöhst du Grenzwerte (z. B. --max-calls 200 --max-minutes 120) und mit agenttracking guard --reset schaltest du sie ab.",
          },
          {
            id: "what-mcp-audit-checks",
            q: "Was prüft agenttracking audit und was ändert agenttracking fix?",
            a: "agenttracking audit durchsucht lokale MCP- und Agent-Konfigurationen (Claude Code, Cursor, Gemini, Antigravity, .mcp.json) nach ungepinnten npx-Paketen ohne Version, unverschlüsselten http://-Endpunkten, Klartext-Secrets, ungeschützten Cron-Jobs und zu breiten Wildcards wie Bash(*). agenttracking fix pinnt Versionen, lagert Secrets in eine chmod-600-Datei (~/.agenttracking/secrets.env) aus und aktiviert Standard-Guardrails, jeweils mit Zeitstempel-Backup neben jeder geänderten Datei.",
          },
          {
            id: "existing-hooks-and-uninstall",
            q: "Überschreibt connect bestehende Hooks und lässt sich alles sauber deinstallieren?",
            a: "Bestehende Claude-Code- oder Cursor-Hooks bleiben erhalten: connect ergänzt nur seine eigenen Einträge und legt ein Backup an. Zur rückstandslosen Entfernung führst du agenttracking disconnect all aus, stellst bei Nutzung von agenttracking fix zuerst deine *.bak-agenttracking-*-Backups wieder her, deinstallierst das Binary (z. B. brew uninstall agenttracking oder ~/.local/bin/agenttracking löschen) und entfernst ~/.agenttracking.",
          },
        ],
      },
      {
        id: "privacy-gdpr",
        title: "Datenschutz, Zero-Prompt-Architektur & DSGVO",
        items: [
          {
            id: "what-data-is-sent",
            q: "Welche Daten werden genau übertragen und was bleibt immer lokal?",
            a: `Bei verbundenem Cloud-Monitoring senden Hooks ausschließlich Event-Typen, Tool-Namen, Erfolg/Fehler, Projektordner-Namen, Host-Labels, lokal gehashte Session-IDs sowie SHA-256-Config-Fingerabdrücke und MCP-Zähler (bei Cron-Jobs zusätzlich Exit-Code, Dauer und optional maskiertes stderr). Prompts, Antworten, Tool-Argumente oder -Ausgaben, Dateiinhalte, vollständige Pfade, Transkripte und Secret-Werte verlassen dein Gerät technisch nie. Rohereignisse werden nach ${AGENT_EVENT_RETENTION_DAYS} Tagen automatisch gelöscht.`,
          },
          {
            id: "gdpr-eu-hosting",
            q: "Ist Agent Tracking für DSGVO-strenge EU-Teams und Betriebsräte geeignet?",
            a: "Ja. Weder Prompts noch Quellcode oder Kundendaten verlassen Entwickler-Rechner, der gehostete Dienst läuft auf Servern in Deutschland (EU), ein Auftragsverarbeitungsvertrag (/de/avv) mit Unterauftragsverarbeitern und EU-Standardvertragsklauseln steht direkt bereit und der gesamte AGPL-3.0-Code ist prüfbar sowie selbst hostbar.",
          },
        ],
      },
      {
        id: "integrations-websites",
        title: "Unterstützte Agents, API/MCP & kostenloses Website-Tool",
        items: [
          {
            id: "supported-agents",
            q: "Welche Coding-Agents, Runner und Protokolle werden unterstützt?",
            a: "Native nicht-destruktive Hooks unterstützen Claude Code, Cursor, Codex CLI, Gemini CLI und Google Antigravity (agy) über connect all. Beliebige Cron-Jobs, Shell-Skripte und GitHub-Actions-Workflows laufen über agenttracking wrap, eigene Agents senden OpenTelemetry-Spans an POST /api/agents/otlp.",
          },
          {
            id: "api-and-mcp-server",
            q: "Kann mein KI-Assistent den Flottenstatus per API oder MCP abfragen?",
            a: `Ja. Authentifizierter Lesezugriff steht über GET ${SITE_ORIGIN}/api/agents/fleet (Bearer-Token) sowie über den Streamable-HTTP-MCP-Server unter ${SITE_ORIGIN}/api/mcp mit dem Tool get_fleet_status bereit, sodass Claude, ChatGPT oder Cursor Ausfälle, Drift und Hänger direkt abfragen können.`,
          },
          {
            id: "website-ai-analytics",
            q: "Was ist das kostenlose Website-AI-Analytics-Tool unter /de/websites?",
            a: `Agent Tracking enthält zusätzlich ein kostenloses, cookiefreies Website-Analytics-Tool unter /de/websites. Ein schlankes Script unter 5 KB erfasst KI-Referrals (ChatGPT, Perplexity, Claude, Copilot, Gemini) und WebMCP-Tool-Aufrufe ohne Cookies und ohne gespeicherte Roh-IPs (Rohdaten verfallen nach ${RAW_RETENTION_DAYS} Tagen). Optionale Serverlog-Importe verifizieren KI-Crawler gegen veröffentlichte Anbieter-IP-Bereiche, und Serverbelege bestätigen echte Anfragen oder Buchungen.`,
          },
          {
            id: "website-rankings-and-prompts",
            q: "Verbessert das Website-Tool mein KI-Ranking oder zeigt es exakte ChatGPT-Prompts?",
            a: "Nein. Das Website-Tool zeigt beobachtete Referrals, verifizierte Crawler-Abrufe und Tool-Fehler, damit dein Team technische Hürden beheben und Abläufe nachtesten kann. Weder HTTP-Referrer noch Serverlogs verraten zuverlässig den exakten Prompt eines Nutzers, und kein Mess-Tool garantiert bessere KI-Zitierungen.",
          },
          {
            id: "export-data",
            q: "Kann ich meine Daten exportieren oder ohne Lock-in wechseln?",
            a: "Ja. Flotten- und Website-Statistiken stehen über JSON-API, MCP und CSV-Export bereit, geschützte Berichte lassen sich als JSON exportieren und die gesamte AGPL-3.0-Anwendung kann jederzeit auf eigener Infrastruktur weiterbetrieben werden.",
          },
        ],
      },
    ],
  },
};

export function faqPageItems(locale: FaqLocale): FaqItem[] {
  return FAQ_PAGE_COPY[locale].groups.flatMap((g) => g.items);
}

export function faqPageSchema(locale: FaqLocale) {
  const c = FAQ_PAGE_COPY[locale];
  const url = locale === "de" ? `${SITE_ORIGIN}/de/faq` : `${SITE_ORIGIN}/faq`;
  const homeUrl = locale === "de" ? `${SITE_ORIGIN}/de` : `${SITE_ORIGIN}/`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faqpage`,
      url,
      name: c.h1,
      inLanguage: locale,
      isPartOf: { "@id": `${SITE_ORIGIN}/#site` },
      about: { "@id": `${SITE_ORIGIN}/#app` },
      mainEntity: faqPageItems(locale).map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.homeLabel, item: homeUrl },
        { "@type": "ListItem", position: 2, name: c.crumbLabel, item: url },
      ],
    },
  ];
}

export function faqPageMarkdown(locale: FaqLocale): string {
  const c = FAQ_PAGE_COPY[locale];
  const url = locale === "de" ? `${SITE_ORIGIN}/de/faq` : `${SITE_ORIGIN}/faq`;
  return [
    `# ${c.h1}`,
    "",
    `> ${c.dek}`,
    "",
    `Source: ${url}`,
    c.updatedLabel,
    "",
    ...c.groups.flatMap((g) => [
      `## ${g.title}`,
      "",
      ...g.items.flatMap((item) => [`### ${item.q}`, "", item.a, ""]),
    ]),
  ].join("\n");
}
