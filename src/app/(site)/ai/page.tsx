import { AskPortfolio } from "@/components/ai/AskPortfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ask my portfolio",
  description:
    "Grounded Q&A demo: ask questions about Sunil Balami’s projects and get answers with sources.",
};

export default function AiPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Ask my portfolio
        </h1>
        <p className="max-w-2xl text-slate-600">
          Ask questions about my projects and experience. Responses are grounded
          in my case studies.
        </p>
      </header>

      <AskPortfolio />
    </section>
  );
}
