import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useSpring } from "motion/react";
import { HotelDrawing } from "./HotelDrawing";
import { SYSTEMS } from "./systems";

const WHOLE: [number, number, number] = [610, 285, 1330];
const SPRING = { stiffness: 46, damping: 15, mass: 1 };

/**
 * A guest's arrival, told by scrolling. The drawing stays pinned while the cards pass over it;
 * whichever card crosses the middle of the screen decides where the camera looks.
 */
export const Walk = () => {
  const still = useReducedMotion();
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const cx = useSpring(WHOLE[0], SPRING);
  const cy = useSpring(WHOLE[1], SPRING);
  const cw = useSpring(WHOLE[2], SPRING);

  const frame = () => {
    const el = svg.current;
    if (!el) return;
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    const wide = w >= 900;
    // The part of the screen the card leaves free, and its middle.
    const viewW = cw.get() / (wide ? 0.6 : 0.96);
    const viewH = (viewW * h) / w;
    const x = cx.get() - viewW * (wide ? 0.68 : 0.5);
    const y = cy.get() - viewH * (wide ? 0.53 : 0.29);
    el.setAttribute("viewBox", `${x} ${y} ${viewW} ${viewH}`);
  };
  useMotionValueEvent(cx, "change", frame);
  useMotionValueEvent(cy, "change", frame);
  useMotionValueEvent(cw, "change", frame);

  useEffect(() => {
    const [x, y, w] = still ? WHOLE : (SYSTEMS[active - 1]?.focus ?? WHOLE);
    cx.set(x);
    cy.set(y);
    cw.set(w);
  }, [active, still, cx, cy, cw]);

  useEffect(() => {
    const el = svg.current;
    const steps = list.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!el || !steps) return;
    frame();
    const size = new ResizeObserver(frame);
    size.observe(el);
    const middle = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin: "-50% 0px -49% 0px" }
    );
    steps.forEach((s) => middle.observe(s));
    return () => {
      size.disconnect();
      middle.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="sf-walk" id="systems">
      <div className="sf-walk-stage" aria-hidden="true">
        <svg ref={svg} preserveAspectRatio="xMidYMid slice">
          <HotelDrawing active={active} />
        </svg>
        <div className="sf-walk-bar">
          {SYSTEMS.map((s, i) => (
            <i key={s.id} className={active > i ? "on" : ""} />
          ))}
        </div>
      </div>

      <div className="sf-walk-steps" ref={list}>
        <div className="sf-step sf-wrap" data-step="0">
          <div className="sf-step-text">
            <h2>Follow one guest from the street to the bed</h2>
            <p>Eight systems look after them on the way in. Scroll, and we'll switch each one on.</p>
          </div>
        </div>
        {SYSTEMS.map((s, i) => (
          <div className="sf-step sf-wrap" data-step={i + 1} key={s.id}>
            <article className={active === i + 1 ? "sf-card now" : "sf-card"}>
              <h3>{s.name}</h3>
              <div className="sf-card-photo">
                <img src={s.img} alt={s.alt} loading="lazy" />
              </div>
              <div className="sf-card-body">
                <strong>{s.spec}</strong>
                <p>{s.body}</p>
              </div>
            </article>
          </div>
        ))}
        <div className="sf-step sf-wrap" data-step="9">
          <div className="sf-step-text">
            <h2>Every system on, all wired back to one rack</h2>
            <p>One team fits it, one team answers when you call.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
