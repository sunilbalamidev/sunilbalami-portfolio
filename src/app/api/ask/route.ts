import { NextResponse } from "next/server";
import { answerFromPortfolio } from "@/lib/portfolio-knowledge";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const question = typeof body?.question === "string" ? body.question : "";

  if (!question.trim()) {
    return NextResponse.json({ error: "Missing question" }, { status: 400 });
  }

  const result = answerFromPortfolio(question);

  return NextResponse.json(result);
}
