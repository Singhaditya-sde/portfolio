import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import useDialog from "../hooks/useDialog.js";

export default function CommandPalette({ open, onClose, commands }) {
  const dialogProps = useDialog(open, onClose);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (open) { setQuery(""); setSel(0); inputRef.current?.focus(); }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return commands.filter((c) => (c.label + " " + c.group).toLowerCase().includes(q));
  }, [query, commands]);

  useEffect(() => {
    listRef.current?.querySelector(".sel")?.scrollIntoView({ block: "nearest" });
  }, [sel, filtered]);

  const run = (i) => {
    const c = filtered[i];
    if (!c) return;
    onClose();
    c.run();
  };

  const onKeyDown = (e) => {
    const n = filtered.length;
    if (!n) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % n); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + n) % n); }
    else if (e.key === "Enter") { e.preventDefault(); run(sel); }
  };

  return (
    <dialog className="palette" {...dialogProps}>
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => { setQuery(e.target.value); setSel(0); }}
        onKeyDown={onKeyDown}
        placeholder="Type a command or search…"
        autoComplete="off"
      />
      <ul id="palette-list" ref={listRef}>
        {!filtered.length && <li className="empty">No results</li>}
        {filtered.map((c, i) => (
          <Fragment key={c.group + c.label}>
            {c.group !== filtered[i - 1]?.group && <li className="group">{c.group}</li>}
            <li className={`item${i === sel ? " sel" : ""}`} onClick={() => run(i)} onMouseMove={() => setSel(i)}>
              <span>{c.label}</span><small>{c.hint || ""}</small>
            </li>
          </Fragment>
        ))}
      </ul>
      <div className="palette-foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
        <span><kbd>↵</kbd> select</span>
        <span><kbd>esc</kbd> close</span>
      </div>
    </dialog>
  );
}
