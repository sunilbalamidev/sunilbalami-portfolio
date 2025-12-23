import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sunil Balami — Application Integration & Automation Engineer focused on AI-powered workflows and full-stack systems.",
};

export default function AboutPage() {
  return (
    <section className="space-y-12">
      {/* Intro */}
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">About</h1>
        <p className="max-w-2xl text-slate-600">
          I’m an Application Integration & Automation Engineer based in Sydney.
          I build systems that reduce manual work, connect tools, and turn
          unstructured data into reliable workflows using AI.
        </p>
      </header>

      {/* How I work */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">How I work</h2>

        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="p-4">
            <p className="font-medium">Problem-first</p>
            <p className="mt-1 text-sm text-slate-600">
              I focus on understanding the real problem before choosing tools or
              technologies.
            </p>
          </Card>

          <Card className="p-4">
            <p className="font-medium">Systems thinking</p>
            <p className="mt-1 text-sm text-slate-600">
              I design solutions as systems — data flow, edge cases, and
              scalability matter.
            </p>
          </Card>

          <Card className="p-4">
            <p className="font-medium">Practical AI</p>
            <p className="mt-1 text-sm text-slate-600">
              I use AI where it adds real value, not as a buzzword or gimmick.
            </p>
          </Card>
        </div>
      </section>

      {/* What I focus on */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          What I focus on
        </h2>

        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-slate-700">
          <li>AI-powered automation and workflow optimization</li>
          <li>Integrating SaaS platforms and APIs</li>
          <li>Building maintainable full-stack products</li>
          <li>Turning messy inputs into structured, useful data</li>
        </ul>
      </section>

      {/* Background */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Background</h2>
        <p className="max-w-2xl text-slate-700">
          I enjoy working at the intersection of engineering and product —
          building things that are technically sound, easy to use, and actually
          helpful in day-to-day work. My recent projects focus heavily on AI,
          automation, and integration-heavy systems.
        </p>
      </section>
    </section>
  );
}
