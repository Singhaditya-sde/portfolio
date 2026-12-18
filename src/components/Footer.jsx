import { PROFILE, SOCIALS, EXPERIENCE } from "../data.js";
import SocialLogo from "./SocialLogo.jsx";
import { RESUME_HASH } from "../hooks/useRoute.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>Navigate</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#education">Education</a></li>
            {EXPERIENCE.length > 0 && <li><a href="#work">Work</a></li>}
            <li><a href="#stack">Stack</a></li>
            <li><a href={RESUME_HASH}>Resume</a></li>
          </ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul className="footer-socials">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener" aria-label={s.name}><SocialLogo name={s.icon} /></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container copyright">
        © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
      </div>
    </footer>
  );
}
