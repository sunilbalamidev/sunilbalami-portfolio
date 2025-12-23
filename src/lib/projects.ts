export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  links: {
    caseStudy?: string;
    live?: string;
    github?: string;
  };
  featured?: boolean;
  impactLine?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-job-email-scanner",
    title: "AI Job Email Scanner",
    tagline: "Auto-detects job emails and extracts key details with GPT",
    description:
      "Automates job email triage by extracting role, company, links, and next steps into structured summaries.",
    stack: ["Node.js", "GPT", "Automation", "Email Processing"],
    highlights: [
      "Structured extraction",
      "Workflow automation",
      "Fast triage UI",
    ],
    links: {
      caseStudy: "/projects/ai-job-email-scanner",
      github: "https://github.com/sunilbalamidev/Job_Application_Scanner",
    },
    featured: true,
    impactLine: "Automated job email triage into structured summaries.",
  },
  {
    slug: "job-tracker",
    title: "Job Tracker",
    tagline: "Track applications with auth, CRUD, and clean workflows",
    description:
      "A full-stack tracker to manage applications end-to-end with filtering, statuses, and a responsive UI.",
    stack: ["React", "Node.js", "MongoDB", "Auth"],
    highlights: ["Auth + CRUD", "Filtering & search", "Responsive UI"],
    links: {
      caseStudy: "/projects/job-tracker",
      live: "https://job-tracker-client-cqyn.onrender.com/",
      github: "https://github.com/sunilbalamidev/Job-Tracker",
    },
    featured: true,
    impactLine: "Auth + CRUD tracker with search/filter and status workflow.",
  },
  {
    slug: "beach-bums-cafe",
    title: "Beach Bums Café Website",
    tagline: "Performance-first marketing site with polished UI",
    description:
      "A fast, mobile-first website designed for real customers—menus, sections, and smooth navigation.",
    stack: ["Next.js", "React", "Tailwind"],
    highlights: [
      "Mobile-first UX",
      "Performance focus",
      "Production deployment",
    ],
    links: {
      caseStudy: "/projects/beach-bums-cafe",
      live: "https://beach-bums-cafe.vercel.app/",
      github: "https://github.com/sunilbalamidev/Beach-Bums-Cafe",
    },
    featured: true,
    impactLine: "Mobile-first site built for speed, clarity, and conversions.",
  },
];
