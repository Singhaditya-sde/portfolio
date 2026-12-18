import { useEffect, useState } from "react";

export const RESUME_HASH = "#/resume";

const read = () => (location.hash === RESUME_HASH ? "resume" : "home");

export default function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHash = () => setRoute(read());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);
  return route;
}
