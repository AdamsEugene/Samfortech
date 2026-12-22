import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { LogoMark, Wordmark } from "../landing/Logo";
import { PHONE, PHONE_HREF } from "../landing/contact";

const navigation = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Gallery", path: "/gallery" },
  { label: "Training", path: "/training" },
  { label: "Contact", path: "/contact" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setIsMenuOpen(false);

  return (
    <header className="sf-header">
      <div className="sf-wrap">
        <Link to="/" className="sf-brand" aria-label="SamforTech home" onClick={close}>
          <LogoMark />
          <Wordmark />
        </Link>
        <nav className="sf-nav" aria-label="Main">
          {navigation.map((item) => (
            <Link key={item.path} to={item.path} aria-current={pathname === item.path ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <a className="sf-header-phone" href={PHONE_HREF}>
          <Phone size={17} aria-hidden="true" /> <span>{PHONE}</span>
        </a>
        <button
          type="button"
          className="sf-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isMenuOpen && (
        <nav className="sf-menu" aria-label="Main">
          {navigation.map((item) => (
            <Link key={item.path} to={item.path} aria-current={pathname === item.path ? "page" : undefined} onClick={close}>
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};
