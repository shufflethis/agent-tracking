import Link from "next/link";
import { FAQ_PAGE_COPY, faqPageItems, faqPageSchema, type FaqLocale } from "@/lib/faq-page";
import { href } from "@/lib/i18n";
import { GITHUB_URL } from "@/lib/site";

export default function FaqPageView({ locale }: { locale: FaqLocale }) {
  const c = FAQ_PAGE_COPY[locale];
  const total = faqPageItems(locale).length;
  const ld = faqPageSchema(locale);
  const L = (p: string) => href(p, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
      />

      <article className="shell section" style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="pagehead" style={{ marginBottom: 28 }}>
          <p className="eyebrow">
            {c.eyebrow} · {total}
          </p>
          <h1 style={{ maxWidth: "20ch", marginBottom: 12 }}>{c.h1}</h1>
          <p className="dek" style={{ maxWidth: "66ch", marginBottom: 8 }}>
            {c.dek}
          </p>
          <p style={{ fontSize: 13.5, color: "var(--muted)", margin: 0 }}>{c.updatedLabel}</p>
        </div>

        <nav
          aria-label={c.jumpLabel}
          className="card"
          style={{ maxWidth: 820, padding: "16px 20px", marginBottom: 34, fontSize: 14.5 }}
        >
          <strong style={{ display: "block", marginBottom: 6 }}>{c.jumpLabel}</strong>
          <p style={{ margin: 0, lineHeight: 1.7 }}>
            {c.groups.map((g, i) => (
              <span key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
                {i < c.groups.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </nav>

        <div className="prose" style={{ maxWidth: 820 }}>
          {c.groups.map((group) => (
            <section key={group.id} id={group.id} style={{ marginBottom: 36, scrollMarginTop: 90 }}>
              <h2>{group.title}</h2>
              {group.items.map((item) => (
                <div key={item.id} id={item.id} style={{ marginBottom: 22, scrollMarginTop: 90 }}>
                  <h3 style={{ marginBottom: 6 }}>{item.q}</h3>
                  <p style={{ marginTop: 0 }}>{item.a}</p>
                </div>
              ))}
            </section>
          ))}
        </div>

        <section className="card" style={{ maxWidth: 820, marginTop: 40, padding: 28 }}>
          <h2 style={{ fontSize: 22, marginTop: 0, marginBottom: 8 }}>{c.ctaTitle}</h2>
          <p style={{ color: "var(--ink-2)", margin: "0 0 18px", maxWidth: "60ch" }}>{c.ctaText}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="btn" href={L("/demo/fleet")}>
              {c.ctaDemo}
            </Link>
            <Link className="btn ghost" href={L("/docs")}>
              {c.ctaDocs}
            </Link>
            <a className="btn ghost" href={GITHUB_URL} target="_blank" rel="noopener">
              {c.ctaGithub}
            </a>
          </div>
        </section>
      </article>
    </>
  );
}
