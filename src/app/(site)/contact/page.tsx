import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sunil Balami — Application Integration & Automation Engineer based in Sydney.",
};

export default function ContactPage() {
  return (
    <section className="space-y-12">
      {/* Header */}
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
        <p className="max-w-2xl text-slate-600">
          If you’re looking for someone who builds reliable systems, automation,
          and AI-powered workflows, I’d be happy to talk.
        </p>
      </header>

      {/* How I can help */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">How I can help</h2>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            "AI & workflow automation",
            "Application integrations (SaaS, APIs)",
            "Full-stack product development",
          ].map((item) => (
            <Card key={item} className="p-4">
              <p className="font-medium">{item}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact methods */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Get in touch</h2>

        <div className="grid gap-3 sm:grid-cols-2">
          <Card className="p-5">
            <p className="text-sm text-slate-500">Email</p>
            <p className="mt-1 font-medium">sunil.balami.dev@gmail.com</p>

            <div className="mt-3">
              <Button
                href="mailto:sunil.balami.dev@gmail.com"
                className="w-full"
              >
                Send email
              </Button>
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-sm text-slate-500">LinkedIn</p>
            <p className="mt-1 font-medium">linkedin.com/in/sunilbalami</p>

            <div className="mt-3">
              <Button
                href="https://www.linkedin.com/in/sunilbalami"
                className="w-full"
                variant="secondary"
              >
                Open LinkedIn
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Availability */}
      <section className="rounded-2xl border border-black/5 bg-slate-50 p-5">
        <p className="font-medium">Availability</p>
        <p className="mt-1 text-slate-600">
          Open to full-time roles, contract work, and collaboration on
          automation or AI-driven products.
        </p>
      </section>
    </section>
  );
}
