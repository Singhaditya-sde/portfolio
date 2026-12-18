import { useEffect, useState } from "react";
import { PROFILE, EXPERIENCE } from "../data.js";
import Icon from "./Icon.jsx";
import useActiveSection from "../hooks/useActiveSection.js";
import { RESUME_HASH } from "../hooks/useRoute.js";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  EXPERIENCE.length > 0 && { id: "work", label: "Work" },
].filter(Boolean);

export default function Nav({ route, onOpenPalette, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(LINKS.map((l) => l.id), route === "home");

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="logo" aria-label="Home"><span>{PROFILE.name[0]}</span></a>
        <nav className="nav-links">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={route === "home" && active === l.id ? "active" : undefined}>{l.label}</a>
          ))}
          <a href={RESUME_HASH} className={route === "resume" ? "active" : undefined}>Resume</a>
        </nav>
        <div className="nav-actions">
          <button className="kbd-btn" onClick={onOpenPalette} aria-label="Open command menu">
            <Icon name="search" size={14} />
            <kbd>Ctrl K</kbd>
          </button>
          <button className="icon-btn" onClick={onToggleTheme} aria-label="Toggle theme">
            <Icon name="sun" size={16} className="sun" />
            <Icon name="moon" size={16} className="moon" />
          </button>
        </div>
      </div>
    </header>
  );
}
