import useDialog from "../hooks/useDialog.js";

export default function DetailDialog({ item, onClose }) {
  const dialogProps = useDialog(!!item, onClose);
  return (
    <dialog className="sheet" {...dialogProps}>
      {item && (
        <>
          <div className="sheet-head">
            <h3>{item.title}</h3>
            <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
          </div>
          <p className="muted">{item.desc}</p>
          <ul className="detail-list">
            {item.items.map(([a, b]) => <li key={a}><span>{a}</span><span>{b}</span></li>)}
          </ul>
        </>
      )}
    </dialog>
  );
}
