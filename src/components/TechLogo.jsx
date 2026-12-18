import {
  siBun, siDocker, siExpress, siFastapi, siGit, siJavascript, siLinux, siMongodb, siNextdotjs,
  siNodedotjs, siPostgresql, siPrisma, siPython, siReact, siRedis, siTailwindcss, siTypescript, siVitest,
} from "simple-icons";

const ICONS = {
  "Bun": siBun, "Docker": siDocker, "Express": siExpress, "FastAPI": siFastapi, "Git": siGit,
  "JavaScript": siJavascript, "Linux": siLinux, "MongoDB": siMongodb, "Next.js": siNextdotjs,
  "Node.js": siNodedotjs, "PostgreSQL": siPostgresql, "Prisma": siPrisma, "Python": siPython,
  "React": siReact, "Redis": siRedis, "Tailwind": siTailwindcss, "Tailwind CSS": siTailwindcss,
  "TypeScript": siTypescript, "Vitest": siVitest,
};

// Near-black brand colors vanish in dark mode, so those logos follow the text color instead.
export function logoColor(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.15 ? "currentColor" : `#${hex}`;
}

export default function TechLogo({ name }) {
  const icon = ICONS[name];
  if (!icon) return <span className="tech-logo tech-logo-fallback" aria-hidden="true">{name[0]}</span>;
  return (
    <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
      <path d={icon.path} fill={logoColor(icon.hex)} />
    </svg>
  );
}
