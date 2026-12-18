import { useState } from "react";
import { initials } from "../utils.js";

export default function TimelineItem({ title, badge, date, subtitle, meta = [], points = [], defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const expandable = points.length > 0;
  const toggle = () => expandable && setOpen((o) => !o);
  return (
    <li
      className={`job${open ? " open" : ""}${expandable ? "" : " static"}`}
      tabIndex={expandable ? 0 : undefined}
      aria-expanded={expandable ? open : undefined}
      onClick={toggle}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}
    >
      <div className="job-logo">{initials(title)}</div>
      <div>
        <div className="job-head">
          <h3>{title}{badge && <span className="badge">{badge}</span>}</h3>
          <span className="job-date">{date}</span>
        </div>
        <div className="job-role">{subtitle}</div>
        {meta.filter(Boolean).map((m) => <div className="job-loc" key={m}>{m}</div>)}
        {expandable && (
          <div className="job-points">
            <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        )}
      </div>
    </li>
  );
}
