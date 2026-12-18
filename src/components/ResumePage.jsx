import { useEffect, useState } from "react";
import * as pdfjs from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { PROFILE } from "../data.js";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const RENDER_WIDTH = 1600;

export default function ResumePage() {
  const [pages, setPages] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const task = pdfjs.getDocument(PROFILE.resume);
    (async () => {
      try {
        const pdf = await task.promise;
        const out = [];
        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: RENDER_WIDTH / base.width });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;

          const links = (await page.getAnnotations())
            .filter((a) => a.subtype === "Link" && a.url)
            .map((a) => {
              const [x1, y1, x2, y2] = viewport.convertToViewportRectangle(a.rect);
              return {
                url: a.url,
                left: (Math.min(x1, x2) / viewport.width) * 100,
                top: (Math.min(y1, y2) / viewport.height) * 100,
                width: (Math.abs(x2 - x1) / viewport.width) * 100,
                height: (Math.abs(y2 - y1) / viewport.height) * 100,
              };
            });
          out.push({ src: canvas.toDataURL("image/png"), ratio: viewport.width / viewport.height, links });
        }
        if (!cancelled) setPages(out);
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => { cancelled = true; task.destroy(); };
  }, []);

  return (
    <section className="resume-page">
      <h1 className="page-title">Resume</h1>
      <p className="page-sub">View and download my resume.</p>
      <div className="resume-actions">
        <a className="btn" href={PROFILE.resume} download>Download PDF ↓</a>
        <a className="btn btn-ghost" href={PROFILE.resume} target="_blank" rel="noopener">Open in new tab ↗</a>
      </div>
      <hr className="rule" />

      {error && <p className="muted">Couldn't load the resume. <a className="u-link" href={PROFILE.resume}>Open the PDF directly.</a></p>}
      {!error && !pages.length && <div className="resume-sheet resume-loading" aria-label="Loading resume" />}
      {pages.map((p, i) => (
        <div className="resume-sheet" key={i} style={{ aspectRatio: p.ratio }}>
          <img src={p.src} alt={`${PROFILE.name} resume, page ${i + 1}`} />
          {p.links.map((l, j) => (
            <a
              key={j}
              href={l.url}
              target="_blank"
              rel="noopener"
              aria-label={l.url}
              style={{ left: `${l.left}%`, top: `${l.top}%`, width: `${l.width}%`, height: `${l.height}%` }}
            />
          ))}
        </div>
      ))}
    </section>
  );
}
