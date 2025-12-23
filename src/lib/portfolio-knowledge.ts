import { caseStudies } from "@/lib/case-studies";

export type Citation = {
  slug: string;
  section: string;
};

export type GroundedAnswer = {
  answer: string;
  citations: Citation[];
};

type Chunk = {
  slug: string;
  section: string;
  text: string;
};

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
}

function score(query: string, text: string) {
  const q = normalize(query).split(/\s+/).filter(Boolean);
  const t = normalize(text);

  let hits = 0;
  for (const w of q) {
    if (w.length < 3) continue;
    if (t.includes(w)) hits += 1;
  }
  return hits;
}

export function answerFromPortfolio(query: string): GroundedAnswer {
  const chunks: Chunk[] = caseStudies.flatMap((c) => [
    { slug: c.slug, section: "Overview", text: c.overview },
    { slug: c.slug, section: "Problem", text: c.problem },
    { slug: c.slug, section: "Solution", text: c.solution },
    { slug: c.slug, section: "System Design", text: c.architecture.join(" ") },
    { slug: c.slug, section: "Key Features", text: c.features.join(" ") },
    { slug: c.slug, section: "Tech Stack", text: c.stack.join(" ") },
    { slug: c.slug, section: "Impact", text: c.impact },
    {
      slug: c.slug,
      section: "Future Improvements",
      text: c.improvements.join(" "),
    },
  ]);

  const ranked = chunks
    .map((ch) => ({ ch, s: score(query, ch.text) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 3);

  const best = ranked.filter((r) => r.s > 0);

  if (!best.length) {
    return {
      answer:
        "I couldn’t find a strong match in my case studies yet. Try asking about “AI Job Email Scanner”, “Job Tracker”, system design, features, or tech stack.",
      citations: [],
    };
  }

  const citations = best.map((b) => ({
    slug: b.ch.slug,
    section: b.ch.section,
  }));

  const answer =
    "Here’s what I can say based on my case studies:\n\n" +
    best
      .map((b) => `- (${b.ch.slug} • ${b.ch.section}) ${b.ch.text}`)
      .join("\n\n");

  return { answer, citations };
}
