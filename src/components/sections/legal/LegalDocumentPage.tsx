import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";

export type LegalTableRow = {
  cells: string[];
};

export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; label?: string; text: string }
  | { type: "table"; headers: string[]; rows: LegalTableRow[] };

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalMetaItem = {
  label: string;
  value: string;
};

type LegalDocumentPageProps = {
  documentTitle: string;
  metaDescription: string;
  sectionId: string;
  index: string;
  label: string;
  title: string;
  subtitle: string;
  statusLabel?: string;
  metaItems: LegalMetaItem[];
  sections: LegalSection[];
  siblingLink: {
    label: string;
    href: string;
    description: string;
  };
};

const GLYPHS = " .:*+<>/oO#";

export default function LegalDocumentPage({
  documentTitle,
  metaDescription,
  sectionId,
  index,
  label,
  title,
  subtitle,
  statusLabel,
  metaItems,
  sections,
  siblingLink,
}: LegalDocumentPageProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  useEffect(() => {
    const prevTitle = document.title;
    document.title = documentTitle;

    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content") ?? null;
    if (meta) meta.setAttribute("content", metaDescription);

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const prevOgTitle = ogTitle?.getAttribute("content") ?? null;
    if (ogTitle) ogTitle.setAttribute("content", documentTitle);

    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    const prevOgDesc = ogDesc?.getAttribute("content") ?? null;
    if (ogDesc) ogDesc.setAttribute("content", metaDescription);

    const twTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    const prevTwTitle = twTitle?.getAttribute("content") ?? null;
    if (twTitle) twTitle.setAttribute("content", documentTitle);

    const twDesc = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    const prevTwDesc = twDesc?.getAttribute("content") ?? null;
    if (twDesc) twDesc.setAttribute("content", metaDescription);

    return () => {
      document.title = prevTitle;
      if (meta && prevDesc !== null) meta.setAttribute("content", prevDesc);
      if (ogTitle && prevOgTitle !== null) ogTitle.setAttribute("content", prevOgTitle);
      if (ogDesc && prevOgDesc !== null) ogDesc.setAttribute("content", prevOgDesc);
      if (twTitle && prevTwTitle !== null) twTitle.setAttribute("content", prevTwTitle);
      if (twDesc && prevTwDesc !== null) twDesc.setAttribute("content", prevTwDesc);
    };
  }, [documentTitle, metaDescription]);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <div id={sectionId} data-section={sectionId} className="relative text-foreground">
      <section aria-label={title} className="relative pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(6.5rem,12vw,9rem)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="mb-[clamp(1.25rem,2.5vw,2rem)] flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground transition-colors duration-300 hover:text-accent"
            >
              <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true" />
              <span>Back to homepage</span>
            </Link>
            <div className="flex flex-wrap items-center gap-4">
              {statusLabel && (
                <p className="border border-border bg-card px-3 py-1.5 text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-accent">
                  {statusLabel}
                </p>
              )}
              <Link
                to={siblingLink.href}
                className="group inline-flex items-center gap-1.5 text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground transition-colors duration-300 hover:text-accent"
              >
                <span>{siblingLink.label}</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <motion.div
            initial={reduce ? false : "hidden"}
            animate="shown"
            className="kit-card relative p-[clamp(1.5rem,3vw,2.5rem)]"
          >
            <ScrambleLabel
              text={index}
              chars={GLYPHS}
              duration={0.5}
              className="mx-auto w-fit whitespace-nowrap tabular-nums text-[length:var(--text-h3)] leading-none tracking-[var(--heading-tracking)] text-accent"
            />
            <div className="relative mt-[0.5rem] py-[0.35em] text-[length:var(--text-h1)]">
              <motion.div
                aria-hidden="true"
                variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.9, ease: kit.ease } } }}
                className="absolute inset-x-0 top-0 h-px origin-center bg-border"
              />
              <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                <motion.h1
                  variants={{ hidden: { y: "100%" }, shown: { y: "0%", transition: { duration: kit.base, ease: kit.ease, delay: 0.15 } } }}
                  className="text-balance text-center text-[length:clamp(2.25rem,4.5vw,4rem)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground"
                >
                  {title}
                </motion.h1>
              </div>
              <motion.div
                aria-hidden="true"
                variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.9, ease: kit.ease } } }}
                className="absolute inset-x-0 bottom-0 h-px origin-center bg-border"
              />
              <ScrambleLabel
                text={label}
                chars={GLYPHS}
                duration={0.5}
                className="absolute bottom-[0.3rem] left-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground lg:block"
              />
            </div>

            <p className="mx-auto mt-[clamp(1.25rem,2.5vw,2rem)] max-w-[66ch] text-balance text-center text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
              {subtitle}
            </p>

            <dl className="mt-[clamp(1.75rem,3vw,2.5rem)] grid grid-cols-1 gap-4 border-t border-border pt-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2 lg:grid-cols-4">
              {metaItems.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-[length:var(--text-small)] leading-[1.35] text-card-foreground [overflow-wrap:anywhere]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      <section aria-label={`${title} contents`} className="relative pb-[clamp(2rem,4vw,3.5rem)]">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-2 lg:grid-cols-[minmax(15rem,18rem)_minmax(0,1fr)] lg:items-start">
          <nav
            aria-label="On this page"
            className="kit-card p-[clamp(1.25rem,2vw,1.5rem)] lg:sticky lg:top-[5rem]"
          >
            <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-accent">
              Contents
            </p>
            <ol className="mt-4 flex flex-col">
              {sections.map((section) => (
                <li key={section.id} className="border-t border-border last:border-b">
                  <button
                    type="button"
                    onClick={() => handleJump(section.id)}
                    className="group flex w-full cursor-pointer items-baseline gap-3 py-2.5 text-left transition-colors duration-300 hover:text-accent"
                  >
                    <span className="shrink-0 tabular-nums text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground group-hover:text-accent">
                      {section.number}
                    </span>
                    <span className="min-w-0 text-[length:var(--text-small)] leading-[1.3] text-card-foreground group-hover:text-accent [overflow-wrap:anywhere]">
                      {section.title}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex min-w-0 flex-col gap-2">
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="kit-card scroll-mt-[5.5rem] p-[clamp(1.25rem,2.5vw,2.25rem)]"
              >
                <div className="flex items-baseline gap-3 border-b border-border pb-4">
                  <span className="shrink-0 tabular-nums text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-accent">
                    {section.number}
                  </span>
                  <h2 className="min-w-0 text-balance text-[length:var(--text-h3)] uppercase leading-[1.1] tracking-[var(--heading-tracking)] text-card-foreground [overflow-wrap:anywhere]">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-5 flex max-w-[68ch] flex-col gap-4">
                  {section.blocks.map((block, blockIndex) => {
                    if (block.type === "paragraph") {
                      return (
                        <p
                          key={`${section.id}-p-${blockIndex}`}
                          className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground"
                        >
                          {block.text}
                        </p>
                      );
                    }
                    if (block.type === "list") {
                      return (
                        <ul
                          key={`${section.id}-l-${blockIndex}`}
                          className="flex flex-col gap-2.5"
                        >
                          {block.items.map((item, itemIndex) => (
                            <li
                              key={`${section.id}-li-${blockIndex}-${itemIndex}`}
                              className="flex items-start gap-3 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground"
                            >
                              <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 bg-accent" />
                              <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    if (block.type === "callout") {
                      return (
                        <div
                          key={`${section.id}-c-${blockIndex}`}
                          className="border border-border bg-background p-4"
                        >
                          {block.label && (
                            <p className="mb-2 text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-accent">
                              {block.label}
                            </p>
                          )}
                          <p className="text-[length:var(--text-small)] leading-[1.55] text-card-foreground">
                            {block.text}
                          </p>
                        </div>
                      );
                    }
                    return (
                      <div
                        key={`${section.id}-t-${blockIndex}`}
                        className="w-full max-w-full overflow-x-auto border border-border bg-background"
                      >
                        <table className="w-full min-w-[30rem] border-collapse text-left">
                          <thead>
                            <tr className="border-b border-border bg-card">
                              {block.headers.map((header) => (
                                <th
                                  key={header}
                                  scope="col"
                                  className="px-3.5 py-2.5 text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-accent"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, rowIndex) => (
                              <tr
                                key={`${section.id}-tr-${blockIndex}-${rowIndex}`}
                                className="border-t border-border first:border-t-0"
                              >
                                {row.cells.map((cell, cellIndex) => (
                                  <td
                                    key={`${section.id}-td-${blockIndex}-${rowIndex}-${cellIndex}`}
                                    className={
                                      cellIndex === 0
                                        ? "px-3.5 py-3 align-top text-[length:var(--text-small)] font-medium leading-[1.45] text-foreground"
                                        : "px-3.5 py-3 align-top text-[length:var(--text-small)] leading-[1.45] text-muted-foreground"
                                    }
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}

            <div className="kit-card flex flex-col gap-4 p-[clamp(1.25rem,2.5vw,2rem)] sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-accent">
                  Related document
                </p>
                <p className="mt-2 text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">
                  {siblingLink.description}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link to={siblingLink.href} className="btn-secondary bg-background">
                  <p className="btn-label">{siblingLink.label}</p>
                </Link>
                <Link to="/#contact" className="btn-primary">
                  <p className="btn-label">Contact form</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
