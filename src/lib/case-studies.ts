export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  features: string[];
  stack: string[];
  impact: string;
  improvements: string[];
  metrics?: { label: string; value: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-job-email-scanner",
    title: "AI Job Email Scanner",
    summary:
      "An AI-powered system that automatically detects job-related emails and extracts structured insights.",
    overview:
      "The AI Job Email Scanner reduces manual email triage by monitoring incoming messages, identifying job opportunities, and extracting key details using AI.",
    problem:
      "Job seekers receive a high volume of emails from multiple sources, each formatted differently, making it easy to miss important information.",
    solution:
      "I built an automated pipeline that filters job-related emails and uses AI to convert unstructured content into clean, actionable data.",
    architecture: [
      "Node.js email ingestion service",
      "Rule-based + AI-assisted classification",
      "GPT-powered structured extraction",
      "Optional storage and workflow triggers",
    ],
    features: [
      "Automatic job email detection",
      "Extraction of role, company, and links",
      "Consistent structured output",
      "Designed for workflow integration",
    ],
    stack: ["Node.js", "Automation", "GPT", "Email"],
    impact:
      "Significantly reduced manual email triage time and demonstrated practical AI automation in real-world workflows.",
    improvements: [
      "User-configurable extraction rules",
      "Dashboard for reviewing extracted jobs",
      "Direct integration with job tracking tools",
    ],
  },
  {
    slug: "job-tracker",
    title: "Job Tracker",
    summary:
      "A full-stack job application tracker with authentication, clean workflows, and a scalable structure for real-world use.",
    overview:
      "Job Tracker helps users manage applications end-to-end — storing roles, companies, statuses, notes, and follow-ups in one place. The goal was to create a reliable CRUD product with good UX and maintainable architecture.",
    problem:
      "Tracking applications across spreadsheets, emails, and notes leads to missed follow-ups and inconsistent data. Users need a simple system to log progress, stay organised, and search/filter quickly.",
    solution:
      "I built a full-stack app with authenticated access, structured data models, and a clean UI. The system supports fast entry, filtering, and a clear status workflow so users can track progress without friction.",
    architecture: [
      "Client UI for creating and managing applications",
      "Node.js backend API with validation and auth",
      "Database persistence with structured models",
      "Status workflow + filtering and search",
    ],
    features: [
      "Authentication + protected routes",
      "Create, update, and delete applications",
      "Status pipeline (applied → interview → offer, etc.)",
      "Filtering, search, and quick edits",
      "Responsive UI for desktop and mobile",
    ],
    stack: ["React", "Node.js", "MongoDB", "Auth"],
    metrics: [
      { label: "Workflow", value: "Applied → Interview → Offer" },
      { label: "Core capability", value: "Auth + CRUD + Search/Filter" },
      { label: "UX goal", value: "Fast logging + clean tracking" },
    ],

    impact:
      "Created a practical system that improves organisation and follow-up reliability. Demonstrates end-to-end product thinking: data modelling, backend APIs, UX, and maintainable structure.",
    improvements: [
      "Add reminders + calendar integration for follow-ups",
      "Support multiple boards/views (Kanban, table)",
      "Analytics dashboard (response rates, time-to-offer)",
      "Import from emails or CSV",
    ],
  },
  {
    slug: "beach-bums-cafe",
    title: "Beach Bums Café Website",
    summary:
      "A performance-first, mobile-focused café website built for real customers and day-to-day operations.",
    overview:
      "Beach Bums Café needed a fast, easy-to-update website that worked well on mobile and helped customers quickly find menus, opening hours, and location details. The focus was clarity, speed, and real-world usability rather than visual noise.",
    problem:
      "The café required an online presence that was easy for customers to navigate on mobile devices, loaded quickly, and reflected the brand without overcomplicating the experience. Existing solutions often felt slow, cluttered, or hard to update.",
    solution:
      "I built a mobile-first website with clear navigation, optimized assets, and simple content structure. The site prioritises menu visibility, location details, and performance, ensuring customers can find information quickly without friction.",
    architecture: [
      "Next.js frontend with static generation",
      "Component-based UI for easy updates",
      "Optimized images and assets for fast load times",
      "Simple content structure aligned with café operations",
    ],
    features: [
      "Mobile-first responsive layout",
      "Fast-loading pages with optimized assets",
      "Clear menu and location sections",
      "Simple navigation designed for real customers",
    ],
    stack: ["Next.js", "React", "Tailwind"],
    metrics: [
      { label: "Primary device", value: "Mobile-first" },
      { label: "Focus", value: "Speed & clarity" },
      { label: "Use case", value: "Real customer traffic" },
    ],
    impact:
      "Delivered a practical, fast, and easy-to-use website that supports everyday customer needs and reflects the café’s brand without unnecessary complexity.",
    improvements: [
      "Add seasonal menu updates via CMS",
      "Introduce basic analytics for visitor behaviour",
      "Integrate online ordering or bookings if needed",
    ],
  },
];
