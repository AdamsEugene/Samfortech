import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import colour from "./img/hero.webp";
import colourSmall from "./img/hero-sm.webp";
import night from "./img/hero-dim.webp";
import { PHONE, PHONE_HREF, whatsapp } from "./contact";

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * The lens from the logo, held over the hotel: night vision outside it, full colour inside.
 * It wanders by itself, follows a mouse, and opens to the whole picture as you scroll.
 */
export const Hero = () => {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const el = stage.current;
    const tr = track.current;
    if (!el || !tr) return;

    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    let visible = true;
    const start = performance.now();
    let x = el.clientWidth * 0.74;
    let y = el.clientHeight * 0.5;

    const draw = (now: number) => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const wide = w >= 900;
      const t = (now - start) / 1000;
      const room = tr.offsetHeight - h;
      const p = room > 0 ? clamp(-tr.getBoundingClientRect().top / room) : 0;

      const homeX = wide ? 0.75 : 0.62;
      const homeY = wide ? 0.52 : 0.26;
      const tx = pointer?.x ?? w * (homeX + (still ? 0 : Math.sin(t * 0.42) * (wide ? 0.13 : 0.2)));
      const ty = pointer?.y ?? h * (homeY + (still ? 0 : Math.sin(t * 0.67 + 1) * (wide ? 0.15 : 0.06)));
      const ease = pointer ? 0.14 : 0.05;
      x += (tx - x) * (still ? 1 : ease);
      y += (ty - y) * (still ? 1 : ease);

      const base = wide ? Math.min(w * 0.145, h * 0.27) : w * 0.27;
      const intro = still ? 1 : easeOut(clamp((t - 0.35) / 1.5));
      const open = p * p * Math.hypot(w, h) * 1.05;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      el.style.setProperty("--r", `${base * intro + open}px`);
      el.style.setProperty("--p", `${p}`);
      if (!still && visible) frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still) return;
      const box = el.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const leave = () => (pointer = null);
    const redraw = () => still && draw(performance.now());

    const seen = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !still) frame = requestAnimationFrame(draw);
    });
    seen.observe(tr);
    frame = requestAnimationFrame(draw);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("resize", redraw);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", redraw);
    };
  }, [still]);

  return (
    <section ref={track} className={still ? "sf-hero still" : "sf-hero"}>
      <div ref={stage} className="sf-hero-stage">
        <img src={night} alt="" className="sf-hero-img" />
        <div className="sf-hero-lens">
          <img
            src={colour}
            srcSet={`${colourSmall} 1100w, ${colour} 2200w`}
            sizes="(max-width: 900px) 130vw, 100vw"
            alt="A hotel at dusk with every balcony lit, palms and a pool"
            className="sf-hero-img"
          />
        </div>
        <svg className="sf-hero-ring" viewBox="-150 -150 300 300" aria-hidden="true">
          <circle r="100" />
          <path d="M79,79L132,132" />
        </svg>

        <div className="sf-wrap sf-hero-copy">
          <h1>
            {["Smart hotel", "security &", "automation", "solutions"].map((line, i) => (
              <span className="sf-rise" key={line}>
                <span style={{ animationDelay: `${0.15 + i * 0.09}s` }}>{line} </span>
              </span>
            ))}
          </h1>
          <p>Proven enterprise technology for modern hospitality. Free on-site survey and quotation for your hotel.</p>
          <div className="sf-actions">
            <a className="sf-btn" href={whatsapp()} target="_blank" rel="noreferrer">
              <MessageCircle size={20} aria-hidden="true" /> Book a free survey
            </a>
            <a className="sf-phone" href={PHONE_HREF}>
              <Phone size={20} aria-hidden="true" /> {PHONE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
