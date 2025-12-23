import Link from "next/link";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/lib/projects";

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{project.tagline}</p>
        </div>

        {project.featured ? (
          <span className="mt-0.5 shrink-0 rounded-full border border-black/10 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            Featured
          </span>
        ) : null}
      </div>

      {project.impactLine ? (
        <p className="mt-3 text-sm font-medium text-slate-900">
          {project.impactLine}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-black/10 bg-white px-2 py-1 text-xs text-slate-700"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <Link
          href={`/projects/${project.slug}`}
          className="font-medium text-slate-900 underline underline-offset-4 hover:text-slate-700"
        >
          Case study
        </Link>

        {project.links.live ? (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="text-slate-600 underline underline-offset-4 hover:text-slate-900"
          >
            Live
          </a>
        ) : null}

        {project.links.github ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="text-slate-600 underline underline-offset-4 hover:text-slate-900"
          >
            GitHub
          </a>
        ) : null}
      </div>
    </Card>
  );
}
