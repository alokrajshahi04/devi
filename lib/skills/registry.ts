import type { Skill } from "./types";

import { motivationSkill } from "./motivation";
import { reelsSkill } from "./reels";
import { strategySkill } from "./strategy";
import { devSkill } from "./dev";
import { launchSkill } from "./launch";
import { avoidanceSkill } from "./avoidance";

export const SKILLS = [
  motivationSkill, // always loaded
  avoidanceSkill,
  strategySkill,
  reelsSkill,
  devSkill,
  launchSkill,
];

export function pickSkills(
  userMessage: string,
  history: { role: string; content: string }[] = []
): { active: typeof SKILLS; activatedIds: string[] } {
  // Always include alwaysLoad skills.
  // For triggered skills, check the latest user message + the last
  // few turns (because "should I" might be the answer to something
  // the user said 2 turns ago).

  const recentUserTurns = history
    .filter((m) => m.role === "user")
    .slice(-3)
    .map((m) => m.content);

  const haystack = [userMessage, ...recentUserTurns].join("\n");

  const activated: { skill: (typeof SKILLS)[number]; priority: number }[] = [];

    for (const skill of SKILLS) {
      if (skill.alwaysLoad) {
        activated.push({ skill, priority: -1 });
        continue;
      }
      if (skill.triggers?.some((re) => re.test(haystack))) {
        activated.push({ skill, priority: skill.priority ?? 0 });
      }
    }

  // Keep at most 4 triggered skills to bound prompt size. Sort by priority.
  const triggered = activated
    .filter((a) => !a.skill.alwaysLoad)
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 4)
    .map((a) => a.skill);

  const always = activated.filter((a) => a.skill.alwaysLoad).map((a) => a.skill);

  return {
    active: [...always, ...triggered],
    activatedIds: triggered.map((s) => s.id),
  };
}

export function buildSkillsSection(active: typeof SKILLS): string {
  if (active.length === 0) return "";
  const parts = active.map((s) => `## Skill: ${s.name}\n\n${s.content}`);
  return `# Activated knowledge\n\n${parts.join("\n\n---\n\n")}`;
}
