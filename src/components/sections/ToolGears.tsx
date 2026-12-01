import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { Maximize2 } from "lucide-react";
import { personalTools, type PersonalTool } from "../../data/portfolioContent";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { slugify } from "../../lib/slugify";
import { useHashTarget, useMediaQuery } from "../../lib/scrollFx";
import { GEAR, cogPath, sectorMid, sectorPath } from "../../lib/gearLayout";
import { SectionTitle } from "./shared";

/* ==========================================================================
   TOOLS I BUILT FOR MYSELF
   One gear, cut into a slice per tool (two tools = two halves). Hover, focus
   or tap a slice to read about that tool. The card sits on the left, the gear
   on the right; on phones the gear goes on top.
   Everything comes from `personalTools` in portfolioContent.ts: add an entry
   and the gear is re-cut into one more slice.
   ========================================================================== */

const IDLE_DEG_PER_S = 4; // one slow turn every 90 seconds
const COG_TEETH = 12;
const COG_RO = 62;
const COG_RR = 51;
const HUB_R = 34;
const VIEW = GEAR.ro + 16; // viewBox half-size: tooth tips plus room for a slice to slide out

const initials = (t: PersonalTool) =>
  (t.short ?? t.name.split(" ").map((w) => w[0]).join("")).slice(0, 2).toUpperCase();

/* Full-size screenshot over the page. Esc, the backdrop or the arrows work. */
function Lightbox({ shots, index, onIndex, onClose }: {
  shots: { src: string; alt: string; name: string }[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useFocusTrap<HTMLDivElement>(true);
  const shot = shots[index];

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (shots.length > 1 && e.key === "ArrowRight") onIndex((index + 1) % shots.length);
      else if (shots.length > 1 && e.key === "ArrowLeft") onIndex((index - 1 + shots.length) % shots.length);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, shots.length, onIndex, onClose]);

  return createPortal(
    <div className="al-shotbox" role="dialog" aria-modal="true" aria-label={`${shot.name} screenshot`} ref={ref} onClick={onClose}>
      <button type="button" className="al-shotbox-close" aria-label="Close" onClick={onClose}>×</button>
      {shots.length > 1 && (
        <>
          <button
            type="button" className="al-shotbox-nav is-prev" aria-label="Previous screenshot"
            onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + shots.length) % shots.length); }}
          >‹</button>
          <button
            type="button" className="al-shotbox-nav is-next" aria-label="Next screenshot"
            onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % shots.length); }}
          >›</button>
        </>
      )}
      <figure className="al-shotbox-fig" onClick={(e) => e.stopPropagation()}>
        <img src={shot.src} alt={shot.alt} />
        <figcaption>{shot.name}</figcaption>
      </figure>
    </div>,
    document.body,
  );
}

export function ToolGears() {
  const tools = personalTools;
  const n = tools.length;
  const slugs = useMemo(() => tools.map((t) => slugify(t.name)), [tools]);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");

  const [active, setActive] = useState(0);
  useHashTarget(slugs, (i) => setActive(i));
  const [zoom, setZoom] = useState<number | null>(null); // index into `shots`

  const shots = useMemo(
    () =>
      tools.flatMap((t, i) =>
        t.image ? [{ tool: i, src: t.image, alt: t.imageAlt ?? t.name, name: t.name }] : [],
      ),
    [tools],
  );
  const openZoom = () => {
    const i = shots.findIndex((s) => s.tool === active);
    if (i >= 0) setZoom(i);
  };
  const closeZoom = useCallback(() => setZoom(null), []);
  const moveZoom = useCallback((i: number) => {
    setZoom(i);
    setActive(shots[i].tool);
  }, [shots]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const wheelRef = useRef<SVGGElement>(null);
  const cogRef = useRef<SVGGElement>(null);
  const labelRefs = useRef<(SVGTextElement | null)[]>([]);
  const [near, setNear] = useState(false);

  /* Rotation state lives in a ref and is painted straight onto the SVG, so
     spinning never re-renders React. `vel` is degrees per second. */
  const st = useRef({ angle: 0, vel: 0, cog: 0, over: false, down: false, moved: false, lastA: 0, lastT: 0, sx: 0, sy: 0 });

  const paint = useCallback(() => {
    const { angle, cog } = st.current;
    wheelRef.current?.setAttribute("transform", `rotate(${angle.toFixed(2)})`);
    cogRef.current?.setAttribute("transform", `rotate(${(cog - angle * 1.5).toFixed(2)})`);
    /* Each name runs along its slice, and flips itself over whenever that
       would leave it upside down, so it is always readable. */
    for (let i = 0; i < n; i++) {
      const el = labelRefs.current[i];
      if (!el) continue;
      const mid = sectorMid(i, n);
      const along = (mid * 180) / Math.PI + 90; // reading direction in the gear's own frame
      const onScreen = (((angle + along) % 360) + 540) % 360 - 180; // and as the viewer sees it
      const a = Math.abs(onScreen) > 90 ? along + 180 : along;
      el.setAttribute("transform", `rotate(${a.toFixed(2)} ${(Math.cos(mid) * GEAR.label).toFixed(2)} ${(Math.sin(mid) * GEAR.label).toFixed(2)})`);
    }
  }, [n]);

  /* Slow drift when left alone, momentum after a flick, and a stop while the
     pointer rests on the gear so the slice under it stays put. Runs only while
     the gear is on screen, and not at all with reduced motion. */
  useEffect(() => {
    paint();
    const el = wrapRef.current;
    if (reduce || !el) return;

    let last = 0;
    let raf = 0;
    const frame = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      const s = st.current;
      if (!(s.down && s.moved)) {
        const target = s.over ? 0 : IDLE_DEG_PER_S;
        s.vel += (target - s.vel) * (1 - Math.exp(-dt * (s.over ? 2.6 : 1.1)));
        s.angle = (s.angle + s.vel * dt) % 360;
      }
      s.cog = (s.cog + (14 + Math.abs(s.vel) * 0.35) * dt) % 360;
      paint();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      } else if (!e.isIntersecting) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduce, paint]);

  /* Drag anywhere on the gear to spin it. A press that doesn't travel is still
     a plain click on a slice. */
  const pointerAngle = (e: PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };
  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const s = st.current;
    s.down = true;
    s.moved = false;
    s.sx = e.clientX;
    s.sy = e.clientY;
    s.lastA = pointerAngle(e);
    s.lastT = performance.now();
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const s = st.current;
    if (!s.down) return;
    if (!s.moved) {
      if (Math.hypot(e.clientX - s.sx, e.clientY - s.sy) < 6) return;
      s.moved = true;
      s.vel = 0;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.classList.add("is-dragging");
      s.lastA = pointerAngle(e);
      s.lastT = performance.now();
      return;
    }
    const now = performance.now();
    const a = pointerAngle(e);
    let d = a - s.lastA;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    const dt = Math.max(1, now - s.lastT) / 1000;
    s.angle = (s.angle + d) % 360;
    s.vel = s.vel * 0.55 + (d / dt) * 0.45;
    s.lastA = a;
    s.lastT = now;
    paint();
  };
  const onUp = (e: PointerEvent<SVGSVGElement>) => {
    const s = st.current;
    if (!s.down) return;
    s.down = false;
    e.currentTarget.classList.remove("is-dragging");
    if (!s.moved) return;
    /* A pause before letting go means "stop here", not "keep spinning". */
    if (performance.now() - s.lastT > 90 || reduce) s.vel = 0;
    s.vel = Math.max(-900, Math.min(900, s.vel));
  };

  /* Warm the first image shortly before the section scrolls in, so the default
     card doesn't flash. Everything else stays lazy. */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "1400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!near || !tools[0]?.image) return;
    const img = new Image();
    img.src = tools[0].image;
  }, [near, tools]);

  const pick = (i: number) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(i);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      st.current.angle += e.key === "ArrowLeft" ? -18 : 18;
      paint();
    }
  };

  const current = tools[active];
  const names = n <= 6; // a slice has room for a name; beyond that it shows initials

  return (
    <div className="al-section al-tools" id="tools" data-hl="tools-gears">
      <div className="al-wrap">
        <div className="al-tools-head">
          <SectionTitle title="Small tools." kicker="Daily use." chapter="04" note="Tools I built for myself" />
          <p className="al-tools-sub al-rv">
            Things I built because I kept doing them by hand. <b>Hover a half to read it, or drag the gear to spin it.</b>
          </p>
        </div>

        <div className="al-lead al-tools-grid">
          <div className="al-gears al-rv" id="tools-gears" ref={wrapRef}>
            <svg
              ref={svgRef}
              className="al-wheel"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onPointerEnter={() => { st.current.over = true; }}
              onPointerLeave={() => { st.current.over = false; }}
              viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`} role="group" aria-label="Tools I built for myself">
              <defs>
                <linearGradient id="al-steel" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f1f3f8" />
                  <stop offset="1" stopColor="#c8cfdd" />
                </linearGradient>
                <linearGradient id="al-steel-on" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#e8f1ff" />
                  <stop offset="1" stopColor="#b5d1f8" />
                </linearGradient>
              </defs>

              <g ref={wheelRef}>
              {tools.map((t, i) => {
                  const mid = sectorMid(i, n);
                  const lx = Math.cos(mid) * GEAR.label;
                  const ly = Math.sin(mid) * GEAR.label;
                  return (
                    <g
                      key={t.name}
                      id={slugs[i]}
                      className={"al-sector" + (i === active ? " is-on" : "")}
                      style={{ "--dx": `${(Math.cos(mid) * GEAR.lift).toFixed(2)}px`, "--dy": `${(Math.sin(mid) * GEAR.lift).toFixed(2)}px` } as CSSProperties}
                      role="button"
                      tabIndex={0}
                      aria-pressed={i === active}
                      aria-label={`${t.name}: ${t.tagline}`}
                      onPointerEnter={() => { const s = st.current; if (!(s.down && s.moved) && Math.abs(s.vel) < 60) setActive(i); }}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      onKeyDown={pick(i)}
                    >
                      <path className="al-sector-body" d={sectorPath(i, n)} fillRule="evenodd" />
                      {n > 1 && (
                        <text ref={(el) => { labelRefs.current[i] = el; }} className="al-sector-label" x={lx} y={ly} textAnchor="middle" dominantBaseline="central">
                          {names ? t.name : initials(t)}
                        </text>
                      )}
                    </g>
                  );
              })}
              </g>

              {/* The bore: a small cog with the chosen tool's letters on its face. */}
              <g className="al-bore" aria-hidden="true">
                <g ref={cogRef}>
                  <path className="al-cog" d={cogPath(COG_TEETH, COG_RO, COG_RR)} />
                </g>
                <circle className="al-hub" r={HUB_R} />
                <text className="al-hub-text" textAnchor="middle" dominantBaseline="central" style={{ fontSize: HUB_R * 0.8 }}>
                  {initials(current)}
                </text>
              </g>
            </svg>
          </div>

          <div className="al-lead-panel al-tool-panel al-rv">
            <button
              type="button"
              className="al-tool-media"
              onClick={openZoom}
              aria-label={`Enlarge the ${current.name} screenshot`}
              disabled={!current.image}
            >
              {tools.map((t, i) =>
                t.image ? (
                  <img
                    key={t.name}
                    className={i === active ? "is-on" : undefined}
                    src={t.image}
                    alt={i === active ? (t.imageAlt ?? t.name) : ""}
                    aria-hidden={i === active ? undefined : true}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null,
              )}
              <span className="al-tool-zoom" aria-hidden="true">
                <Maximize2 size={13} strokeWidth={2.4} /> Enlarge
              </span>
            </button>
            <div className="al-tool-stack" aria-live="polite">
              {tools.map((t, i) => (
                <div
                  key={t.name}
                  className={"al-lead-body al-tool-body" + (i === active ? " is-on" : "")}
                  aria-hidden={i === active ? undefined : true}
                >
                  <h3>{t.name}</h3>
                  <p className="al-tool-tag">{t.tagline}</p>
                  <p className="al-tool-desc">{t.description}</p>

                  <div className="al-tool-built">
                    <span className="al-tool-kicker">Built with</span>
                    <div className="al-tags">
                      {t.builtWith.map((b) => <span className="al-tag" key={b}>{b}</span>)}
                    </div>
                    {t.builtNote && <p className="al-tool-note">{t.builtNote}</p>}
                  </div>

                  <div className="al-tags al-tool-tags">
                    {t.tags.map((tag) => <span className="al-tag al-tag-soft" key={tag}>{tag}</span>)}
                  </div>

                  {t.url && (
                    <div className="al-links-row">
                      <a className="al-btn al-tool-btn" href={t.url} target="_blank" rel="noreferrer" tabIndex={i === active ? undefined : -1}>
                        View on GitHub
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {zoom !== null && shots[zoom] && <Lightbox shots={shots} index={zoom} onIndex={moveZoom} onClose={closeZoom} />}
    </div>
  );
}
