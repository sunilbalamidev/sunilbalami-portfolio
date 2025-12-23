import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/lib/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Project case studies in AI automation, integrations, and full-stack development by Sunil Balami.",
};

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const aiProjects = projects.filter((p) =>
    p.stack.some((s) => s.toLowerCase().includes("gpt"))
  );
  const otherProjects = projects.filter((p) => !aiProjects.includes(p));

  return (
    <section className="space-y-12">
      {/* Intro */}
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
        <p className="max-w-2xl text-slate-600">
          A selection of real-world projects focused on automation,
          integrations, and AI-powered workflows.
        </p>
      </header>

      {/* Start here */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Start here</h2>
        <p className="max-w-2xl text-slate-600">
          If you only have a minute, start with the AI Job Email Scanner — it
          best represents how I approach problem solving, system design, and AI
          integration.
        </p>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {featured.slice(0, 1).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* AI / Automation */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          AI & Automation
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {aiProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Other projects */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          Full-stack & Web
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {otherProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </section>
  );
}
