import { STACK } from "../data.js";
import Section from "./Section.jsx";

export default function Stack() {
  return (
    <Section id="stack" title="Tech Stack">
      <ul className="chips">{STACK.map((s) => <li key={s}>{s}</li>)}</ul>
    </Section>
  );
}
