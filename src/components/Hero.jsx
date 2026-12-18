import { PROFILE, SOCIALS } from "../data.js";
import SocialLogo from "./SocialLogo.jsx";
import Avatar from "./Avatar.jsx";
import Section from "./Section.jsx";

export default function Hero({ onCopyEmail }) {
  return (
    <Section id="home" className="hero">
      <Avatar className="avatar" />
      <h1>{PROFILE.name}</h1>
      <p className="subtitle">
        {PROFILE.title} · <a className="u-link" onClick={onCopyEmail}>{PROFILE.email}</a>
      </p>
      <p className="tagline">{PROFILE.tagline}</p>
      <div className="status"><span className="dot" />{PROFILE.status} · {PROFILE.location}</div>
      <ul className="socials">
        {SOCIALS.map((s) => (
          <li key={s.name}>
            <a href={s.url} target="_blank" rel="noopener" aria-label={s.name}>
              <SocialLogo name={s.icon} />{s.name}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
