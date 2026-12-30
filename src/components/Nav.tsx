import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMoon, FiSun } from "react-icons/fi";
import { navIds, navItems } from "../data/navigation";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
import { cssVars } from "../lib/cssVars";
import Wordmark from "./Wordmark";
import "./Nav.css";

// The hero is observed too, so no link is marked current while it is in view.
const observedIds = ["top", ...navIds];

export default function Nav() {
  const active = useActiveSection(observedIds);
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile sheet: lock page scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 960px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header className={`nav${scrolled ? " nav--scrolled" : ""}${open ? " nav--open" : ""}`}>
      <div className="nav__bar container">
        <a href="#top" className="nav__brand" aria-label="Atik Shahrier Rakir, back to top" onClick={() => setOpen(false)}>
          <Wordmark />
          <span className="nav__brand-name">Atik Shahrier Rakir</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <button type="button" className="nav__icon-btn" onClick={toggle} aria-label={themeLabel} title={themeLabel}>
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <a className="btn btn--primary nav__cta" href="#contact">
            Let's talk <FiArrowUpRight className="btn__arrow" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
            <span className="nav__menu-icon" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="nav__sheet" hidden={!open}>
        <nav aria-label="Mobile">
          <ol>
            {navItems.map((item, index) => (
              <li key={item.id} style={cssVars({ "--i": index })}>
                <a ref={index === 0 ? firstLinkRef : undefined} href={`#${item.id}`} onClick={() => setOpen(false)}>
                  <span className="mono">0{index + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </header>
  );
}
