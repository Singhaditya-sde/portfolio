export const PROFILE = {
  name: "Aditya Kumar",
  title: "Engineer & Builder",
  tagline: "I build products end to end, from the backend systems that keep them running to the interfaces people actually use. I care about shipping, and about solving problems worth a business.",
  location: "India",
  email: "singhaditya.cs@gmail.com",          
  resume: "Aditya_cv.pdf",              
  avatar: { light: "avatar-light.jpg", dark: "avatar-dark.jpg" },
  status: "Currently building · open to collaborate",
};

export const SOCIALS = [
  { name: "X",        url: "https://x.com/singhaditya_adi",            icon: "x" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/singhaditya-adi/",  icon: "linkedin" },
  { name: "GitHub",   url: "https://github.com/Singhaditya-sde",       icon: "github" },
  { name: "YouTube",  url: "https://www.youtube.com/@singhaditya_adi",     icon: "youtube" },
  { name: "Instagram",url: "https://www.instagram.com/singhaditya_adi",    icon: "instagram" },
  { name: "Email",    url: "mailto:singhaditya.cs@gmail.com",            icon: "mail" },
];

export const EDUCATION = [
  {
    school: "Government Engineering College Sheikhpura",
    degree: "B.Tech in Computer Science & Engineering",
    start: "2023", end: "2027",
    location: "Sheikhpura, Bihar, India",
    cgpa: 7.94, outOf: 10,
    coursework: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks"],
    highlights: [
      "Member of the college coding club",
      "Organised a 24-hour hackathon",
    ],
  },
];

// Empty for now. When you land an internship or job, add it here and the
// "Experience" section + nav link will show up automatically. Example:
// { company: "Company", role: "SDE Intern", start: "Jan 27", end: "Present",
//   location: "Bengaluru, India", current: true, points: ["What you did."] },
export const EXPERIENCE = [];

export const PROJECTS = [
  {
    title: "GEC Placement Portal",
    year: "2026",
    description: "Placement portal for GEC Sheikhpura's T&P Cell. Students apply to company drives from their phones; the TPO shortlists them and shares profiles with HR through expiring links.",
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Tailwind"],
    live: "https://gec-tpo.vercel.app",
    source: "https://github.com/Singhaditya-sde/portfolio",
    accent: "#2563eb",
    image: "projects/gec-placement-portal.jpg",
  },
  {
    title: "Echo",
    year: "2026",
    description: "Self-hosted voice notes with transcription and speaker tagging.",
    tech: ["Python", "FastAPI", "Whisper"],
    live: "#", source: "#",
    accent: "#10b981",
  },
  {
    title: "Learnly",
    year: "2025",
    description: "Learn any topic with AI in a structured, course-like way.",
    tech: ["React", "Express", "Bun", "Tailwind CSS"],
    live: "#", source: "#",
    accent: "#f59e0b",
  },
  {
    title: "TestPilot",
    year: "2025",
    description: "A test-first harness that writes failing tests before code.",
    tech: ["TypeScript", "Node.js", "Vitest"],
    live: "#", source: "#",
    accent: "#ec4899",
  },
];

export const STACK = [
  "TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Express",
  "Python", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Docker",
  "Tailwind CSS", "Git", "AWS", "Linux",
];

export const COLLECTIONS = {
  Development: [
    {
      key: "gears", title: "Gears", desc: "Tools, devices, and software I use to get work done.",
      items: [
        ["MacBook Air M2", "Daily driver"],
        ["Keychron K2", "Keyboard"],
        ["Logitech MX Master 3S", "Mouse"],
        ["Arc / Chrome", "Browser"],
        ["Notion", "Notes & planning"],
      ],
    },
    {
      key: "setup", title: "Setup", desc: "VS Code configuration and extensions guide.",
      items: [
        ["Theme", "One Dark Pro"],
        ["Font", "JetBrains Mono, 14px"],
        ["ESLint + Prettier", "Formatting"],
        ["GitLens", "Git history inline"],
        ["Error Lens", "Inline diagnostics"],
      ],
    },
    {
      key: "terminal", title: "Terminal", desc: "Zsh, Starship, Fastfetch, and shell configuration.",
      items: [
        ["Shell", "zsh + oh-my-zsh"],
        ["Prompt", "Starship"],
        ["Terminal", "Ghostty / iTerm2"],
        ["Fetch", "Fastfetch"],
        ["Must-haves", "fzf, zoxide, eza, bat"],
      ],
    },
  ],
  Personal: [
    {
      key: "books", title: "Books", desc: "Books that have influenced my thinking and growth.",
      items: [
        ["Atomic Habits", "James Clear"],
        ["Deep Work", "Cal Newport"],
        ["The Pragmatic Programmer", "Hunt & Thomas"],
        ["Zero to One", "Peter Thiel"],
      ],
    },
    {
      key: "movies", title: "Movies", desc: "Films and shows that have inspired and entertained me.",
      items: [
        ["Interstellar", "2014"],
        ["The Social Network", "2010"],
        ["3 Idiots", "2009"],
        ["Silicon Valley", "Series"],
      ],
    },
  ],
};
