// Mock data for the Devi demo. Lets us ship a fully working demo
// before Notion/GitHub OAuth is wired up. Real product replaces this
// with data ingested from the user's connected accounts.

export type DemoCheckin = {
  id: string;
  when: string; // human-readable
  context: string[]; // what Devi saw (Notion pages, commits, etc.)
  message: string; // what Devi said
  kind: "checkin" | "catch" | "nudge" | "idea" | "celebrate";
};

export type DemoMessage = {
  id: string;
  role: "devi" | "user";
  content: string;
  contextChips?: string[]; // small chips showing what data was referenced
};

export const DEMO_CHECKINS: DemoCheckin[] = [
  {
    id: "1",
    when: "Yesterday, 8:14 AM",
    kind: "checkin",
    context: [
      "Notion: Q2 Roadmap (last edited 11 days ago)",
      "GitHub: 3 commits to /web since Monday",
    ],
    message:
      "Morning. You've shipped 3 things on /web this week, but Q2 Roadmap hasn't been touched in 11 days. Want to spend 10 min updating it, or should we cut what's not happening?",
  },
  {
    id: "2",
    when: "Tuesday, 2:30 PM",
    kind: "catch",
    context: [
      "Notion: Pricing page draft",
      "GitHub: 7 PRs merged · 2 opened",
    ],
    message:
      "Heads up — your pricing page still says 'free for early users' but your Stripe integration went live yesterday. You're leaking revenue. Want me to draft the new copy?",
  },
  {
    id: "3",
    when: "Monday, 9:02 AM",
    kind: "nudge",
    context: ["Notion: Founder journal — last entry 3 weeks ago"],
    message:
      "You haven't written in your founder journal in 21 days. Last time you missed 3 weeks, you almost killed the project. 5 minutes today?",
  },
  {
    id: "4",
    when: "Last Friday, 6:48 PM",
    kind: "celebrate",
    context: ["GitHub: v0.1.0 tagged · 4 contributors"],
    message:
      "v0.1.0 is out. Four people shipped this with you. Take the night off. You earned it.",
  },
  {
    id: "5",
    when: "Wednesday, 11:11 AM",
    kind: "idea",
    context: [
      "Notion: 'Problems to solve' page",
      "Linear: 12 issues in backlog",
    ],
    message:
      "I noticed 'Problems to solve' has 3 things that overlap with the Linear backlog. You might be solving the same problem twice. Want to see the overlap?",
  },
];

export const DEMO_CONVERSATION: DemoMessage[] = [
  {
    id: "1",
    role: "user",
    content: "What should I ship this week?",
  },
  {
    id: "2",
    role: "devi",
    content:
      "Based on what I see in your Notion and GitHub, your highest-leverage move is the activation flow. You have 6 PRs open against it, your last journal entry says it's the bottleneck, and 3 user calls mentioned it. The other 2 things in your backlog are not blocking anyone.",
    contextChips: [
      "Notion · Activation spec",
      "GitHub · 6 open PRs",
      "Notion · Last journal entry",
      "Calls · 3 mentions",
    ],
  },
  {
    id: "3",
    role: "user",
    content: "Am I going too slow?",
  },
  {
    id: "4",
    role: "devi",
    content:
      "No. You're averaging 4.2 PRs/week over the last month. That's ahead of where you thought you'd be on May 1. The reason it feels slow is the activation flow is harder than expected — which is normal, and you flagged it correctly in the spec. Don't add more work. Finish this one thing.",
    contextChips: ["GitHub · 4.2 PRs/week", "Notion · May 1 estimate"],
  },
  {
    id: "5",
    role: "user",
    content: "I keep putting off the pricing page.",
  },
  {
    id: "6",
    role: "devi",
    content:
      "I noticed. You've started it 4 times. The pattern is: you draft, second-guess, abandon. Want to know why? It's the same fear you wrote about on April 12 — 'what if no one pays.' Let's not write a pricing page. Let's set up a 15-min call with one user who might pay, and write the page after. Smaller step.",
    contextChips: [
      "Notion · Pricing page (4 drafts)",
      "Notion · April 12 journal",
    ],
  },
];

// Quick canned replies for the demo chat input
export const DEMO_QUICK_PROMPTS = [
  "What should I ship this week?",
  "Am I going too slow?",
  "What am I avoiding?",
  "Catch me up on my own project",
];
