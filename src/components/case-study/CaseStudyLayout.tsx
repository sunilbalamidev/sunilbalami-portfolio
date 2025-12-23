type Props = {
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

export function CaseStudyLayout({
  title,
  summary,
  overview,
  problem,
  solution,
  architecture,
  features,
  stack,
  impact,
  improvements,
  metrics,
}: Props) {
  return (
    <article className="space-y-12">
      <header className="space-y-3">
        <p className="text-sm font-medium text-slate-600">Case Study</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-slate-600">{summary}</p>
      </header>
      {metrics?.length ? (
        <section className="grid gap-3 sm:grid-cols-3">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-black/5 bg-white p-4"
            >
              <p className="text-xs font-medium text-slate-500">{m.label}</p>
              <p className="mt-1 font-medium text-slate-900">{m.value}</p>
            </div>
          ))}
        </section>
      ) : null}

      <Section title="Overview">{overview}</Section>
      <Section title="Problem">{problem}</Section>
      <Section title="Solution">{solution}</Section>

      <ListSection title="System Design" items={architecture} />
      <ListSection title="Key Features" items={features} />

      <Section title="Tech Stack">
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-black/10 bg-white px-2 py-1 text-xs text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Outcome & Impact">{impact}</Section>
      <ListSection title="Future Improvements" items={improvements} />
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const isString = typeof children === "string";

  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>

      {isString ? (
        <p className="max-w-3xl text-slate-700">{children}</p>
      ) : (
        <div className="max-w-3xl text-slate-700">{children}</div>
      )}
    </section>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <ul className="list-disc space-y-2 pl-5 text-slate-700">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
