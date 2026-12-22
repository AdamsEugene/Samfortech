import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Check, Mail, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import rack from "./img/rack.webp";
import monitor from "./img/work-monitor.webp";
import gate from "./img/work-gate.webp";
import estate from "./img/work-estate.webp";
import p1 from "./img/p1.webp";
import p2 from "./img/p2.webp";
import p3 from "./img/p3.webp";
import { EMAIL, PHONE, PHONE_HREF, PLACE, whatsapp } from "./contact";
import { SYSTEMS } from "./systems";

const Rise = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => {
  const still = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

const JOINED = [
  "PABX intercom systems",
  "Structured cabling and server racks",
  "Solar power backup",
  "High-speed guest Wi-Fi vouchers",
  "Remote monitoring control",
];

export const Joined = () => {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["-9%", "9%"]);
  return (
    <section className="sf-joined" ref={ref}>
      <div className="sf-joined-photo">
        <motion.img src={rack} alt="Server rack with teal and yellow network cables" loading="lazy" style={{ y: drift, scale: 1.2 }} />
      </div>
      <div className="sf-joined-list">
        <Rise>
          <h2>And everything behind the wall</h2>
        </Rise>
        <ul>
          {JOINED.map((name, i) => (
            <motion.li
              key={name}
              initial={still ? false : "off"}
              whileInView="on"
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ delayChildren: i * 0.05 }}
            >
              <motion.i variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
              <motion.span variants={{ off: { opacity: 0, x: -36 }, on: { opacity: 1, x: 0 } }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                {name}
              </motion.span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const Count = ({ to, plus }: { to: number; plus?: boolean }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const still = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => run.stop();
  }, [seen, still, to]);
  return (
    <span ref={ref}>
      <span aria-hidden="true">{still ? to : n}{plus && "+"}</span>
      <span className="sr-only">{to}{plus && "+"}</span>
    </span>
  );
};

const WORK = [
  { img: gate, alt: "Black sliding gate and boundary wall topped with electric fencing", name: "Industrial electric fencing", note: "500 m of perimeter, 8,000 V, 4 zones and an alarm" },
  { img: monitor, alt: "Monitor showing many live camera views", name: "Corporate office security", note: "32 IP cameras with central monitoring" },
  { img: estate, alt: "White gate pillars with electric fence posts along the wall", name: "Residential gate automation", note: "Sliding gate with phone control and battery backup" },
];

export const Work = () => (
  <section className="sf-work sf-wrap">
    <Rise className="sf-work-head">
      <h2>Already on walls and gates in Ghana</h2>
      <Link to="/projects" className="sf-link">See all projects</Link>
    </Rise>
    <div className="sf-work-grid">
      {WORK.map((w, i) => (
        <Rise key={w.name} delay={i * 0.08} className="sf-shot">
          <figure>
            <div className="sf-shot-photo">
              <img src={w.img} alt={w.alt} loading="lazy" />
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,14V0H14M86,0H100V14M100,86V100H86M14,100H0V86" />
              </svg>
            </div>
            <figcaption>
              <strong>{w.name}</strong>
              <span>{w.note}</span>
            </figcaption>
          </figure>
        </Rise>
      ))}
    </div>
    <dl className="sf-counts">
      <div><dd><Count to={140} plus /></dd><dt>CCTV cameras installed</dt></div>
      <div><dd><Count to={100} plus /></dd><dt>Automation projects</dt></div>
      <div><dd><Count to={85} plus /></dd><dt>Happy clients</dt></div>
      <div><dd><Count to={8} /></dd><dt>Years of experience</dt></div>
    </dl>
  </section>
);

const VOICES = [
  { img: p1, name: "H.E. Imane Ouaadil", role: "Ambassador of Morocco to Ghana", text: "Samfortech installed our complete CCTV system. Professional work, excellent quality, and great customer service. Highly recommended!" },
  { img: p2, name: "Dr Randy Abbey", role: "Acting CEO, Cocoa Board", text: "The electric fencing and gate automation has greatly improved our security. The team was professional and completed the work on time." },
  { img: p3, name: "Adamu Musah Raha", role: "Eastern Regional NPP Youth Organiser", text: "Outstanding networking setup for our office. Fast, reliable, and secure. The team provided excellent training for our staff." },
];

export const Voices = () => (
  <section className="sf-voices sf-wrap">
    <Rise><h2>What our clients say</h2></Rise>
    <div className="sf-voices-grid">
      {VOICES.map((v, i) => (
        <Rise key={v.name} delay={i * 0.1}>
          <figure>
            <blockquote>{v.text}</blockquote>
            <figcaption>
              <img src={v.img} alt="" loading="lazy" width={56} height={56} />
              <span><strong>{v.name}</strong>{v.role}</span>
            </figcaption>
          </figure>
        </Rise>
      ))}
    </div>
  </section>
);

export const Survey = () => {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const names = SYSTEMS.filter((s) => picked.includes(s.id)).map((s) => s.name);
  const text = names.length
    ? `Hello SamforTech, I'd like a free on-site survey for my hotel.\n\nI'm interested in:\n${names.map((n) => `- ${n}`).join("\n")}`
    : undefined;
  return (
    <section className="sf-survey" id="survey">
      <div className="sf-wrap">
        <Rise>
          <h2>What does your hotel need?</h2>
          <p>Tap the systems you want. We'll come to the hotel, look around and give you a price. The survey is free.</p>
        </Rise>
        <div className="sf-picks" role="group" aria-label="Systems you need">
          {SYSTEMS.map((s) => {
            const on = picked.includes(s.id);
            return (
              <button key={s.id} type="button" aria-pressed={on} onClick={() => toggle(s.id)}>
                {on ? <Check size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
                {s.name}
              </button>
            );
          })}
        </div>
        <div className="sf-actions">
          <a className="sf-btn dark" href={whatsapp(text)} target="_blank" rel="noreferrer">
            <MessageCircle size={20} aria-hidden="true" />
            {names.length ? `Send my ${names.length === 1 ? "choice" : `${names.length} choices`} on WhatsApp` : "Ask on WhatsApp"}
          </a>
          <a className="sf-bigphone" href={PHONE_HREF}>
            <Phone size={26} aria-hidden="true" /> {PHONE}
          </a>
        </div>
        <ul className="sf-where">
          <li><MapPin size={18} aria-hidden="true" /> {PLACE}</li>
          <li><Mail size={18} aria-hidden="true" /> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        </ul>
      </div>
    </section>
  );
};
