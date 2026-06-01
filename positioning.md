# Devi — Positioning & Product Plan

> One page that anchors everything. Update this when the wedge shifts.

## The problem (named, not invented)

Solo founders quit because of **loneliness**, not because of work. The motivation breaks, the project dies, the vision blurs. Even the best ChatGPT workflow can't help — reactive tools wait for you to ask, and the right answer is usually the one you don't think to ask for.

This is not a productivity problem. It's a *partnership* problem.

## The wedge (one sentence)

**Devi is the first AI co-founder that lives in your project context, talks in a real voice, and is open source.**

Four pieces, all required:

1. **Persistent project context** — reads Notion + GitHub (v1), Linear + Calendar (v2)
2. **Voice-first** — speaks, not just types. Daily check-in is a voice note.
3. **Proactive** — surfaces things you'd miss, doesn't wait for prompts
4. **Open source, BYO keys** — trust, cost transparency, no vendor lock

## Audience

Solo founders. Pre-seed. Indie hackers. Technical-but-lonely.

**Not** teams. Teams have humans. **Not** enterprise. They want Jira, not a co-founder.

Primary wedge into the audience: **founder loneliness** (real, named, well-documented) → **AI partner** (the tool category) → **persistent context + voice** (our differentiation).

## What we are NOT building in v1

Lessons from the "AI co-founder" gold rush of 2024–2025:

- ❌ **"Self-evolving" / writes its own integrations** — cool, not shippable. v3.
- ❌ **"Has emotions"** — uncanny valley. Talk about *remembering* and *noticing*, not feelings.
- ❌ **Multi-agent routing UI** — one model for daily check-ins, one escalation path for strategy. No agent marketplace.
- ❌ **Meetings / "join a call"** — too much infra for v1. Web-first.
- ❌ **Mobile app** — web responsive is enough.
- ❌ **Calendar / email integrations** — privacy bar is high. Notion + GitHub first.
- ❌ **A notion AI clone / a code agent** — those categories are owned.

## Competitive landscape (1-pager)

| Player | What they do | Where we win |
|---|---|---|
| ChatGPT / Claude | Reactive assistants | Proactivity + persistent context |
| Lindy AI | Workflow automation | Co-founder framing, not workflow tool |
| Replit Agent / Devin / Cursor | Code agents | Voice, full-life context (not just code) |
| MultiOn / Comet | Browser agents | Open source, voice, "knows your project" |
| YC co-founder matching | Human pairing | Instant, 24/7, no scheduling |
| Notion AI | In-doc AI | Cross-tool awareness, voice, proactivity |

**Defensible position:** persistent context + voice + open source. No one owns all four.

## MVP roadmap (14 days from zero to demo-able)

This repo (`/`, `/demo`, `/api/waitlist`) is **week 1**. Shipped.

| Day | Deliverable | Status |
|---|---|---|
| 1–2 | Landing page + waitlist | ✅ done |
| 3 | Interactive Devi chat demo (scripted) | ✅ done |
| 4 | Brand identity, positioning, brand.md | ✅ done |
| 5–7 | Notion + GitHub OAuth + ingest pipeline | next |
| 8–10 | Daily check-in generator (cheap OSS LLM via OpenRouter) | next |
| 11–13 | Voice (ElevenLabs) on chat + check-ins | next |
| 14 | Polish + demo video + private beta launch | next |

## Pricing

- **Open source:** free forever. BYO keys. You pay OpenRouter + ElevenLabs directly. We never see your data.
- **Hosted (v2):** ~$20/mo. Includes LLM + voice, no setup.
- **Marketplace specialists (v3):** Devi-Marketing, Devi-Dev, Devi-Fundraising — same agent, domain-tuned prompts + integrations.

## Go-to-market (Instagram-first)

The user is idea/product, not an engineer. The GTM is content, not code.

**Phase 1 — Build in public (week 1–3):**
- Post 3x/week: "building Devi" behind-the-scenes, founder loneliness talk, real wins
- The product *is* the content engine — Devi catching things the founder missed = viral reels
- Goal: 1k followers, 200 on the waitlist

**Phase 2 — Launch (week 4):**
- "I built an AI co-founder that actually knows my work. Here's what happened."
- Demo video: 60s, the orb + one check-in + one catch
- Drive traffic to `/` and `/demo`
- Goal: 5k signups, 500 active beta users

**Phase 3 — Community (month 2+):**
- Open source on GitHub, contributors welcome
- "Devi caught this" user story series
- Specialist marketplace (v3) is the long-term wedge

## Voice & tone (for the product, not the brand)

- One observation per day. Max.
- Always references specific data ("the pricing doc, last edited 11 days ago")
- Ends with a question or a clear "next step" — never just an observation
- Never nags. If she has nothing useful to say, she says nothing.
- When escalating to a stronger model, be transparent: "this is a real strategy question, let me think harder" → routes to Claude/GPT-4

## Risks & open questions

1. **Notification fatigue is the #1 killer.** If Devi nags, users mute in 3 days. Plan 80% of v2 work on prompting + filtering, not the LLM.
2. **Voice latency is still hard.** Don't over-invest in sub-300ms latency in v1 — async check-ins are the product, voice is the wrapper.
3. **The "real strategy talk" path needs to be REALLY good.** If Claude escalations are generic, we lose the wedge. Quality bar: indistinguishable from a sharp friend who's been reading your Notion.
4. **"Open source" promise is a moat and a tax.** Build the community as carefully as the product.

## Success metrics

- **Week 1:** 500 waitlist signups
- **Month 1:** 50 active daily users, 30%+ D7 retention
- **Month 3:** 1000 active users, NPS > 50, GitHub stars > 500
- **Month 6:** First paying customer (hosted), or first specialist marketplace cut

If we don't hit week-1 numbers, the wedge is wrong. Pivot to a sharper angle.
