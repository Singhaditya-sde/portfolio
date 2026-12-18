import { EXPERIENCE } from "../data.js";
import Section from "./Section.jsx";
import TimelineItem from "./TimelineItem.jsx";

export default function Experience() {
  if (!EXPERIENCE.length) return null;
  return (
    <Section id="work" title="Experience">
      <ol className="timeline">
        {EXPERIENCE.map((j, i) => (
          <TimelineItem
            key={j.company + j.start}
            title={j.company}
            badge={j.current && "Working"}
            date={`${j.start} – ${j.end}`}
            subtitle={j.role}
            meta={[j.location]}
            points={j.points}
            defaultOpen={i === 0}
          />
        ))}
      </ol>
    </Section>
  );
}
