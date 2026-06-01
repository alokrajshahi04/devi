import { NextResponse } from "next/server";

import { chat, pickModel } from "@/lib/openrouter";
import { buildDeviPrompt, isStrategyQuestion } from "@/lib/devi-prompt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30; // seconds

type Body = {
  apiKey?: string;
  context?: string;
  history?: { role: "user" | "assistant"; content: string }[];
  message?: string;
  forceStrong?: boolean;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { apiKey, context, history, message, forceStrong } = body;

  if (!apiKey || typeof apiKey !== "string") {
    return NextResponse.json(
      { error: "Missing OpenRouter API key. Add yours in settings." },
      { status: 400 }
    );
  }
  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "Empty message" }, { status: 400 });
  }

  // Route to a stronger model when the question looks like strategy.
  // The user can also force-strong via the UI.
  const tier = forceStrong || isStrategyQuestion(message) ? "strong" : "cheap";
  const model = pickModel(tier);

  const systemPrompt = buildDeviPrompt(
    context ?? "",
    message,
    (history ?? []).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }))
  );

  const messages = [
    { role: "system" as const, content: systemPrompt },
    ...(history ?? []).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user" as const, content: message },
  ];

  try {
    const reply = await chat({
      apiKey,
      model,
      messages,
      temperature: 0.7,
      maxTokens: 500,
    });
    return NextResponse.json({ reply, model, tier });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg, model, tier }, { status: 502 });
  }
}
