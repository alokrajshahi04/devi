// OpenRouter client + model routing. OpenRouter gives us one key for
// every model. We use cheap OSS for daily check-ins and a stronger
// model for strategy questions. The user pays OpenRouter directly
// with their own key (BYO keys = no markup, no vendor lock).

export const MODELS = {
  // Cheap, fast, good for casual chat. Free tier available.
  cheap: "meta-llama/llama-3.1-8b-instruct:free",
  // Strong, expensive. Used when the question needs real thought.
  strong: "anthropic/claude-3.5-sonnet",
  // Fallback if Claude isn't available.
  fallback: "openai/gpt-4o-mini",
} as const;

export type ModelTier = "cheap" | "strong";

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type ChatOptions = {
  apiKey: string;
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
};

export async function chat({
  apiKey,
  model,
  messages,
  temperature = 0.7,
  maxTokens = 500,
}: ChatOptions): Promise<string> {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "https://devi.ai",
      "X-Title": "Devi",
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
      // stop sequences that would make Devi sound like a generic assistant
      stop: ["\n\nUser:", "\n\nHuman:"],
    }),
  });

  if (!res.ok) {
    const err = await res.text().catch(() => "");
    throw new Error(
      `OpenRouter ${res.status}: ${err.slice(0, 200) || res.statusText}`
    );
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    throw new Error("Empty response from model");
  }
  return content.trim();
}

export function pickModel(
  tier: ModelTier,
  strongOverride?: string
): string {
  if (tier === "strong") return strongOverride || MODELS.strong;
  return MODELS.cheap;
}
