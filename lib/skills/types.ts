// A skill is a focused prompt module Devi loads when relevant.
// Skills are how we make Devi "auto-suggestive" — instead of a generic
// assistant, she has structured knowledge of specific domains (reels,
// strategy, dev tools, launch, avoidance) that gets injected into her
// context when the conversation warrants it.

export type Skill = {
  id: string;
  name: string;
  description: string; // shown in /playground settings, not in prompt
  triggers?: RegExp[]; // activated when these patterns match the user's message
  alwaysLoad?: boolean; // loaded on every turn regardless of triggers
  priority?: number; // higher = loaded first when multiple match
  content: string; // the actual prompt content
};

// Tells the LLM which skills were activated, in case the model wants
// to acknowledge it. Cheap token cost, big upside in coherence.
export type ActiveSkill = {
  id: string;
  name: string;
  reason: "always" | "trigger";
};
