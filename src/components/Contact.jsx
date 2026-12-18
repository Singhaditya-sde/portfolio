import { PROFILE } from "../data.js";
import Section from "./Section.jsx";

export default function Contact() {
  return (
    <Section id="contact" title="Got something worth building?" className="contact">
      <p>A product idea, a partnership, or a hard problem: I'd like to hear about it.</p>
      <a className="btn" href={`mailto:${PROFILE.email}`}>Start a conversation →</a>
    </Section>
  );
}
