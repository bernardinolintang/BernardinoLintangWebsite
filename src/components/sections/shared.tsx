import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { CardImageCarousel } from "../CardImageCarousel";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useMediaQuery } from "../../lib/scrollFx";

/* Section heading that reveals word by word ("About." then the grey kicker).
   Uses the page-wide .al-rv observer, so it animates when scrolled into view. */
export function SectionTitle({
  title, kicker, chapter, note,
}: {
  title: string;
  kicker?: string;
  /* Chapter number ("02") and a short note ("5 internships") shown above the heading. */
  chapter?: string;
  note?: string;
}) {
  const words = [
    ...title.split(" ").map((w) => ({ w, k: false })),
    ...(kicker ? kicker.split(" ").map((w) => ({ w, k: true })) : []),
  ];
  return (
    <div className="al-title">
      {(chapter || note) && (
        <p className="al-chapter al-rv">
          {chapter && <b>{chapter}</b>}
          {note && <span>{note}</span>}
        </p>
      )}
      <h2 className="al-split al-rv">
        {words.map((x, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className={"al-w" + (x.k ? " al-w-k" : "")} style={{ "--i": i } as CSSProperties}>
              {x.w}
            </span>
          </span>
        ))}
      </h2>
    </div>
  );
}

/* A stat number. It always renders its real value, so the prerendered page, crawlers
   and screenshots never catch it mid-count at zero. (`reduce` is kept so callers
   don't change; there is nothing left to animate.) */
export function CountUp({ value }: { value: string; reduce?: boolean }) {
  return <b>{value}</b>;
}

/* Shows the first few tags and folds the rest behind "+N". */
export function TagList({ tags, max = 3, variant }: { tags: string[]; max?: number; variant?: "pm" }) {
  const [open, setOpen] = useState(false);
  if (tags.length === 0) return null;
  const shown = open ? tags : tags.slice(0, max);
  const hidden = tags.length - shown.length;
  const cls = variant === "pm" ? "al-pm-tag" : "al-tag";
  return (
    <div className={variant === "pm" ? "al-pm-tags" : "al-tags"}>
      {shown.map((t) => (
        <span className={cls} key={t}>{t}</span>
      ))}
      {hidden > 0 && (
        <button
          type="button"
          className={cls + " al-tag-more"}
          onClick={() => setOpen(true)}
          aria-label={`Show ${hidden} more: ${tags.slice(max).join(", ")}`}
        >
          +{hidden}
        </button>
      )}
    </div>
  );
}

/* "● In progress" pill. The dot pulses slowly (switched off for reduced motion in CSS). */
export function StatusPill({ label }: { label: string }) {
  return (
    <span className="al-status">
      <i aria-hidden="true" />
      {label}
    </span>
  );
}

/* Three-column Shipped / In progress / Next board. On narrow screens the
   columns stack, with the first one open and the others collapsed. */
function StatusBoard({ cols }: { cols: { title: string; items: string[] }[] }) {
  const wide = useMediaQuery("(min-width: 640px)");
  if (wide) {
    return (
      <div className="al-board">
        {cols.map((c) => (
          <div className="al-board-col" key={c.title}>
            <h5>{c.title}</h5>
            <ul>{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="al-board is-stacked">
      {cols.map((c, i) => (
        <details className="al-board-col" key={c.title} open={i === 0}>
          <summary>{c.title}<span>{c.items.length}</span></summary>
          <ul>{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
        </details>
      ))}
    </div>
  );
}

export type DetailBlock =
  | { kind: "list"; label: string; items: string[] }
  | { kind: "text"; label: string; text: string }
  | { kind: "table"; label: string; head: [string, string]; rows: [string, string][] }
  | { kind: "board"; label: string; note?: string; cols: { title: string; items: string[] }[] };

function Block({ b }: { b: DetailBlock }) {
  return (
    <div className="al-case-sec">
      <h4>{b.label}</h4>
      {b.kind === "text" && <p>{b.text}</p>}
      {b.kind === "list" && (
        <ul className="al-bullets al-detail-bullets">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>
      )}
      {b.kind === "table" && (
        <table className="al-pairs">
          <thead>
            <tr><th scope="col">{b.head[0]}</th><th scope="col">{b.head[1]}</th></tr>
          </thead>
          <tbody>
            {b.rows.map(([a, c]) => <tr key={a}><th scope="row">{a}</th><td>{c}</td></tr>)}
          </tbody>
        </table>
      )}
      {b.kind === "board" && (
        <>
          {b.note && <p className="al-board-note">{b.note}</p>}
          <StatusBoard cols={b.cols} />
        </>
      )}
    </div>
  );
}

export type DetailContent = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /* Shown as a pill under the title, e.g. "In progress". */
  status?: string;
  /* Extra context after the date, e.g. "Last updated Oct 2026". */
  metaNote?: string;
  /* Rendered in order after `sections`. */
  blocks?: DetailBlock[];
  meta?: string;
  images?: string[];
  imagePositions?: string[];
  imageFit?: "contain";
  description?: string;
  sections?: { label: string; text: string }[];
  bullets?: string[];
  tags?: string[];
  pmTags?: string[];
  links?: { href: string; label: string }[];
  /* Plain-text line shown above the links, e.g. "Private. Walkthrough on request." */
  note?: string;
};

/* One modal for every "read the full story" view: competition case studies,
   project write-ups, and community stories. Nothing is cut from the page,
   it just waits here until someone asks for it. */
export function DetailModal({ content, onClose }: { content: DetailContent | null; onClose: () => void }) {
  const ref = useFocusTrap<HTMLDivElement>(!!content);

  useEffect(() => {
    if (!content) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [content, onClose]);

  if (!content) return null;
  const c = content;
  return createPortal(
    <>
      <div className="al-modal-overlay" onClick={onClose} />
      <div className="al-modal al-modal-lg al-detail" role="dialog" aria-modal="true" aria-labelledby="al-detail-title" ref={ref}>
        <button className="al-modal-close" aria-label="Close" onClick={onClose}>×</button>
        {c.images && c.images.length > 0 && (
          <div className="al-detail-media">
            <CardImageCarousel
              images={c.images}
              alt={c.title}
              imgPos={c.imagePositions?.[0]}
              imagePositions={c.imagePositions}
              fit={c.imageFit}
            />
          </div>
        )}
        {c.eyebrow && <span className="al-badge">{c.eyebrow}</span>}
        <h3 id="al-detail-title">{c.title}</h3>
        {c.subtitle && <div className="al-subtitle">{c.subtitle}</div>}
        {(c.status || c.meta) && (
          <div className="al-date al-detail-meta">
            {c.status && <StatusPill label={c.status} />}
            {c.meta && <span>{c.meta}</span>}
            {c.metaNote && <span>{c.metaNote}</span>}
          </div>
        )}
        {c.description && <p className="al-detail-desc">{c.description}</p>}
        {c.bullets && c.bullets.length > 0 && (
          <ul className="al-bullets al-detail-bullets">
            {c.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        )}
        {c.sections?.map((s) => (
          <div className="al-case-sec" key={s.label}>
            <h4>{s.label}</h4>
            <p>{s.text}</p>
          </div>
        ))}
        {c.blocks?.map((b) => <Block b={b} key={b.label} />)}
        {c.tags && c.tags.length > 0 && (
          <div className="al-tags">
            {c.tags.map((t) => <span className="al-tag" key={t}>{t}</span>)}
          </div>
        )}
        {c.pmTags && c.pmTags.length > 0 && (
          <div className="al-pm-tags">
            {c.pmTags.map((t) => <span className="al-pm-tag" key={t}>{t}</span>)}
          </div>
        )}
        {c.note && <p className="al-note">{c.note}</p>}
        {c.links && c.links.length > 0 && (
          <div className="al-links-row">
            {c.links.map((l) => (
              <a className="al-link" key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
            ))}
          </div>
        )}
      </div>
    </>,
    document.body,
  );
}

/* Hostname for the "browser window" chrome on project cards. */
export function hostOf(url?: string) {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}
