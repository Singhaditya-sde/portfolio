import { useEffect, useState } from "react";

export default function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!enabled) return;
    const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) setActive(en.target.id);
    }), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => spy.disconnect();
  }, [ids.join(), enabled]);
  return active;
}
