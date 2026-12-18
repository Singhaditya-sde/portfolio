import { COLLECTIONS } from "../data.js";
import Section from "./Section.jsx";

export default function Collections({ onOpen }) {
  return Object.entries(COLLECTIONS).map(([group, cards]) => (
    <Section key={group} title={group}>
      <div className="cards">
        {cards.map((c) => (
          <button className="card" key={c.key} onClick={() => onOpen(c.key)}>
            <h3>{c.title}<span className="arrow">→</span></h3>
            <p>{c.desc}</p>
          </button>
        ))}
      </div>
    </Section>
  ));
}
