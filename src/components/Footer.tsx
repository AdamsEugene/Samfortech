import { Link } from "react-router-dom";
import { LogoMark, Wordmark } from "../landing/Logo";
import { EMAIL, PHONE, PHONE_HREF, PLACE, whatsapp } from "../landing/contact";

const links = [
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Gallery", path: "/gallery" },
  { label: "Training", path: "/training" },
  { label: "Contact", path: "/contact" },
];

/** Photos whose licences ask for a credit. */
const credits = [
  { what: "Gate motor", who: "NJR ZA", licence: "CC BY-SA 3.0", src: "https://commons.wikimedia.org/w/index.php?curid=22891441", terms: "https://creativecommons.org/licenses/by-sa/3.0" },
  { what: "Room card switch", who: "Gindcheoutarkoadf OK", licence: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/w/index.php?curid=110028054", terms: "https://creativecommons.org/licenses/by-sa/4.0" },
  { what: "Wi-Fi access point", who: "Sabbo91", licence: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/w/index.php?curid=113894452", terms: "https://creativecommons.org/licenses/by-sa/4.0" },
];

export const Footer = () => (
  <footer className="sf-footer">
    <div className="sf-wrap">
      <div className="sf-footer-top">
        <div>
          <span className="sf-brand">
            <LogoMark size={44} />
            <Wordmark />
          </span>
          <p>Professional hospitality tech installers.</p>
        </div>
        <nav aria-label="Footer">
          {links.map((l) => (
            <Link key={l.path} to={l.path}>{l.label}</Link>
          ))}
        </nav>
        <address>
          <a className="tel" href={PHONE_HREF}>{PHONE}</a>
          <a href={whatsapp()} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span>{PLACE}</span>
        </address>
      </div>
      <div className="sf-footer-end">
        <span>© {new Date().getFullYear()} SamforTech</span>
        <span>
          Photo credits:{" "}
          {credits.map((c, i) => (
            <span key={c.src}>
              {i > 0 && ", "}
              <a href={c.src} target="_blank" rel="noreferrer">{c.what}</a> by {c.who} (
              <a href={c.terms} target="_blank" rel="noreferrer">{c.licence}</a>, cropped)
            </span>
          ))}
        </span>
      </div>
    </div>
  </footer>
);
