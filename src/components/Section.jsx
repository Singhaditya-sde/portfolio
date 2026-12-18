import useReveal from "../hooks/useReveal.js";

export default function Section({ id, title, className = "", children }) {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} className={`reveal ${className}`.trim()}>
      {title && <h2 className="section-title">{title}</h2>}
      {children}
    </section>
  );
}
