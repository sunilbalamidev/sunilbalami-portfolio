import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/lib/projects";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-10 sm:space-y-12">
      {/* Hero */}
      <div className="space-y-4">
        <p className="text-2xl font-medium text-slate-600">
          Application Integration & Automation Engineer • Sydney
        </p>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          I build automated web products — powered by AI.
        </h1>

        <p className="max-w-2xl text-base text-slate-600 sm:text-lg">
          React, Node.js, SaaS integrations, and GPT-powered applications
          focused on real-world impact and scalable workflows.
        </p>

        {/* CTA  */}
        <div className="pt-4 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/projects">View Projects</Button>

            <Button href="/contact" variant="secondary">
              Contact
            </Button>

            <Button href="/projects" variant="secondary">
              Read Case Study
            </Button>
          </div>

          <p className="text-xs text-slate-500">
            Best entry point: start with a featured project.
          </p>
        </div>
      </div>

      {/* Value cards */}
      <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {[
          { k: "What I do", v: "Integrations, automation, AI workflows" },
          { k: "AI focus", v: "RAG systems, GPT apps, automations" },
          { k: "Tech stack", v: "React, Node.js, Next.js, Postgres" },
        ].map((item) => (
          <Card key={item.k} className="p-4 sm:p-5">
            <p className="text-sm text-slate-500">{item.k}</p>
            <p className="mt-0.5 font-medium">{item.v}</p>
          </Card>
        ))}
      </div>
      {/* Featured Projects */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-1 text-slate-600">
              A few recent builds focused on automation, integrations, and AI.
            </p>
          </div>

          <Link
            href="/projects"
            className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-slate-900 hover:text-slate-700"
          >
            <span className="underline underline-offset-4">View all</span>
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {projects
            .filter((p) => p.featured)
            .slice(0, 2)
            .map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
        </div>
      </section>

      {/* AI teaser */}
      <div className="rounded-2xl border border-black/5 bg-slate-50 p-5">
        <h2 className="text-xl font-semibold tracking-tight">
          AI demo: “Ask my portfolio”
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          An AI assistant that answers questions using my real project case
          studies and experience — with sources and grounded responses.
        </p>
      </div>
    </section>
  );
}
