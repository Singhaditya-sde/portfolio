import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PROFILE, SOCIALS, PROJECTS, COLLECTIONS, EXPERIENCE } from "./data.js";
import { scrollToId } from "./utils.js";
import useTheme from "./hooks/useTheme.js";
import useRoute, { RESUME_HASH } from "./hooks/useRoute.js";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Projects from "./components/Projects.jsx";
import Stack from "./components/Stack.jsx";
import Collections from "./components/Collections.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import DetailDialog from "./components/DetailDialog.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import Toast from "./components/Toast.jsx";

const ResumePage = lazy(() => import("./components/ResumePage.jsx"));

const ALL_COLLECTIONS = Object.values(COLLECTIONS).flat();

export default function App() {
  const toggleTheme = useTheme();
  const route = useRoute();
  const [detailKey, setDetailKey] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState({ message: "", visible: false });
  const toastTimer = useRef();

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 1800);
  }, []);

  const copyEmail = useCallback(async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); showToast("Email copied to clipboard"); }
    catch { location.href = `mailto:${PROFILE.email}`; }
  }, [showToast]);

  const commands = useMemo(() => [
    { group: "Navigate", label: "Home", run: () => scrollToId("home") },
    { group: "Navigate", label: "Projects", run: () => scrollToId("projects") },
    { group: "Navigate", label: "Education", run: () => scrollToId("education") },
    ...(EXPERIENCE.length ? [{ group: "Navigate", label: "Work", run: () => scrollToId("work") }] : []),
    { group: "Navigate", label: "Tech Stack", run: () => scrollToId("stack") },
    { group: "Navigate", label: "Contact", run: () => scrollToId("contact") },
    { group: "Navigate", label: "Resume", run: () => { location.hash = RESUME_HASH; } },
    ...ALL_COLLECTIONS.map((c) => ({ group: "Explore", label: c.title, run: () => setDetailKey(c.key) })),
    ...PROJECTS.map((p) => ({ group: "Projects", label: p.title, hint: p.year, run: () => scrollToId("projects") })),
    ...SOCIALS.map((s) => ({ group: "Connect", label: s.name, hint: "↗", run: () => window.open(s.url, "_blank") })),
    { group: "General", label: "Toggle theme", hint: "T", run: toggleTheme },
    { group: "General", label: "Copy email", run: copyEmail },
  ], [toggleTheme, copyEmail]);


  useEffect(() => {
    if (route === "resume") { scrollTo(0, 0); return; }
    const id = location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [route]);


  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (
        e.key.toLowerCase() === "t" && !e.metaKey && !e.ctrlKey &&
        !document.querySelector("dialog[open]") &&
        !/INPUT|TEXTAREA/.test(document.activeElement.tagName)
      ) {
        toggleTheme();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [toggleTheme]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Nav route={route} onOpenPalette={() => setPaletteOpen(true)} onToggleTheme={toggleTheme} />
      {route === "resume" ? (
        <main className="container">
          <Suspense fallback={null}><ResumePage /></Suspense>
        </main>
      ) : (
        <main className="container">
          <Hero onCopyEmail={copyEmail} />
          <Projects />
          <Education />
          <Experience />
          <Stack />
          <Collections onOpen={setDetailKey} />
          <Contact />
        </main>
      )}
      <Footer />
      <DetailDialog item={ALL_COLLECTIONS.find((c) => c.key === detailKey) || null} onClose={() => setDetailKey(null)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} commands={commands} />
      <Toast {...toast} />
    </>
  );
}
