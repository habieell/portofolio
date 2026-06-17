// All portfolio content. Written in my own voice — edit freely.

export const profile = {
  name: "Habil Putra Wardana",
  firstName: "Habil",
  role: "Full-Stack Web Developer",
  location: "Tangerang, Indonesia",
  email: "habieell.pw@gmail.com",
  phone: "+62 878 2354 3726",
  site: "habilportofolio.vercel.app",
  github: "https://github.com/habieell",
  githubHandle: "github.com/habieell",
  linkedin: "https://linkedin.com/in/habieell-putra",
  linkedinHandle: "linkedin.com/in/habieell-putra",
  // optional hero portrait — drop a photo (or an AI-styled version) at /public/me.png
  portrait: "/me.png",
  intro:
    "I build the front-end, the back-end, and the awkward stuff in between — then make sure it actually ships.",
  summary:
    "I'm Habil, a full-stack developer and CS student at UMN in Tangerang. The last couple of years I've been building real products — HR systems, attendance apps, company sites — usually owning the whole thing from the database up to the part you click. I pick up new tools fast, I ship, and I clean up my own mess.",
};

export const stats = [
  { value: "3+", label: "Years writing code" },
  { value: "7", label: "Projects shipped" },
  { value: "4.00", label: "Last semester GPA" },
  { value: "9+", label: "Tools in my stack" },
];

export const experience = [
  {
    company: "PT. Indonesia Consultindo Global",
    role: "Full-Stack Developer (IT Staff)",
    type: "Full-time",
    period: "May 2025 — Feb 2026",
    points: [
      "Took features from idea to production as the full-stack guy.",
      "Built and kept the company's web and mobile apps running.",
      "Lived across the whole stack — database, API, and UI.",
    ],
  },
  {
    company: "PT. Indonesia Consultindo Global",
    role: "Full-Stack Developer (Intern)",
    type: "Internship",
    period: "Feb 2025 — May 2025",
    points: [
      "Did full-stack work on internal company projects.",
      "Helped with UI/UX and turned the designs into real screens.",
      "Shipped alongside the team, from design to deploy.",
    ],
  },
  {
    company: "LPDP Web Dev Training · UMN",
    role: "Teaching Assistant / Module Author",
    type: "Contract",
    period: "Feb 2024 — Mar 2024",
    points: [
      "Wrote the web-dev teaching modules from scratch.",
      "Explained the material live as the TA.",
      "Unstuck people whenever their code threw errors mid-class.",
    ],
  },
];

export const education = [
  {
    school: "Universitas Multimedia Nusantara",
    degree: "B.S. Computer Science",
    period: "Jul 2022 — Present",
    detail:
      "Where I'm learning the fundamentals — databases, OOP, algorithms, web, mobile, ML, and a bit of security. Still going.",
  },
  {
    school: "SMA Negeri 10 Tangerang City",
    degree: "Science Track (MIPA)",
    period: "Jul 2019 — May 2022",
    detail: "Science kid before I switched to writing code full-time.",
  },
];

export const projects = [
  {
    index: "01",
    title: "InJourney K3",
    subtitle: "Incident & Findings Reporting",
    year: "2025",
    role: "Full-Stack",
    image: "/projects/injourney-k3.png",
    description:
      "An incident & findings reporting system for airport safety (K3). Inspectors log issues and track handling and SLA in real time on one dashboard, locked behind internal Supabase auth so only registered staff get in.",
    highlights: [
      "Real-time incident & findings dashboard",
      "Internal Supabase auth — staff only",
      "Role-based access with SLA tracking",
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    accent: "Airport safety",
  },
  {
    index: "02",
    title: "MBTI Test",
    subtitle: "3D Personality Quiz · UMN TV",
    year: "2025",
    role: "Design + Dev",
    image: "/projects/mbti-test.png",
    description:
      "A 3D personality quiz that matches you to a role at UMN TV — think Inside Out meets a career test. Built with Three.js: characters floating in space, drag to spin them around, the whole thing. This one was pure fun to build.",
    highlights: [
      "Interactive 3D characters with Three.js",
      "Quiz logic that maps answers to a role",
      "Playful, animated UI end to end",
    ],
    tools: ["Next.js", "Three.js", "TypeScript", "Tailwind CSS"],
    accent: "3D / WebGL",
  },
  {
    index: "03",
    title: "HRIS",
    subtitle: "Human Resource Info System",
    year: "2025",
    role: "Full-Stack",
    image: "/projects/hris.png",
    description:
      "An internal HR platform that handles the whole employee lifecycle — attendance, leave, permits, business trips, payroll. I worked both ends, front to back, and shipped it with the team on GitHub.",
    highlights: [
      "Attendance, leave, permits, trips & payroll in one place",
      "Built both the API and the UI",
      "Version-controlled and shipped as a team",
    ],
    tools: ["Next.js 15", "Gin (Golang)", "PostgreSQL", "Postman", "DBeaver"],
    accent: "Backend-heavy",
  },
  {
    index: "04",
    title: "Attendance App",
    subtitle: "Web-Based Attendance",
    year: "2025",
    role: "Full-Stack",
    description:
      "A check-in system that actually verifies people are where they say they are — photo + GPS on every punch. I built the Go API, wired it to a Next.js front-end, and stacked leave management and an HR dashboard on top. Made to work for multiple companies at once.",
    highlights: [
      "Photo + geolocation check on every check-in/out",
      "Leave management + HR dashboard built in",
      "Go API talking to a Next.js front-end",
    ],
    tools: ["Golang", "PostgreSQL", "Next.js", "Material UI", "Supabase"],
    accent: "Multi-company",
  },
  {
    index: "05",
    title: "Mamappang",
    subtitle: "Franchise Website",
    year: "2024",
    role: "Lead Dev",
    description:
      "A franchise site built straight from Figma. I led the build, set up the templates and dependencies, and jumped into the design when it needed a hand. Basically the guy who made sure it actually got finished.",
    highlights: [
      "Led the build and kept teammates unblocked",
      "Turned Figma into real, working pages",
      "Set up the templates and project plumbing",
    ],
    tools: ["React", "Sass", "Axios", "Figma"],
    accent: "Team lead",
  },
  {
    index: "06",
    title: "Assets Tracker",
    subtitle: "Asset Management",
    year: "2024",
    role: "Full-Stack",
    description:
      "A tool to keep track of company assets — inventory, maintenance, the boring-but-important stuff. Full CRUD, barcode generation, and export. I built it on Laravel + Filament so it was quick to ship and easy to run.",
    highlights: [
      "Full CRUD for inventory & maintenance",
      "Barcode generation for physical assets",
      "Export when you need a report",
    ],
    tools: ["Laravel", "FilamentPHP", "PostgreSQL"],
    accent: "Internal tool",
  },
  {
    index: "07",
    title: "Technophilmedia",
    subtitle: "Creative Studio Portfolio",
    year: "2024",
    role: "Design + Dev",
    description:
      "A portfolio site for a creative studio. This is where I got into motion — GSAP, Three.js, the kind of scroll work you're looking at right now. Designed and built the whole thing, end to end.",
    highlights: [
      "Designed and coded the full site",
      "Motion-heavy with GSAP + Three.js",
      "Responsive across everything",
    ],
    tools: ["Next.js", "Tailwind CSS", "GSAP", "Three.js"],
    accent: "Motion",
  },
];

export const skills = {
  Languages: ["JavaScript", "TypeScript", "PHP", "Go", "Kotlin", "Java", "SQL"],
  "Frameworks & Libraries": [
    "Next.js",
    "React.js",
    "Laravel",
    "Gin",
    "FilamentPHP",
    "Tailwind CSS",
    "Material UI",
    "Three.js",
  ],
  "Tools & Platforms": [
    "PostgreSQL",
    "MySQL",
    "Prisma",
    "Supabase",
    "GSAP",
    "Vite",
    "Postman",
    "Git",
  ],
};

export const marqueeWords = [
  "Next.js",
  "Golang",
  "Laravel",
  "React",
  "PostgreSQL",
  "GSAP",
  "Three.js",
  "Tailwind",
  "Supabase",
  "Prisma",
  "UI / UX",
  "REST API",
];
