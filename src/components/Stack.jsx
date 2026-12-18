import { STACK } from "../data.js";
import Section from "./Section.jsx";
import TechLogo from "./TechLogo.jsx";

export default function Stack() {
  return (
    <Section id="stack" title="Tech Stack">
      <ul className="chips">{STACK.map((s) => <li key={s}><TechLogo name={s} />{s}</li>)}</ul>
    </Section>
  );
}
