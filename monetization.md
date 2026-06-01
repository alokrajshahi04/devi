# Devi — Monetization Plan

> Honest plan for how this becomes a business. Updated as we learn.

## TL;DR

Three revenue streams, in order of priority:

1. **Paid hosted Devi** (web + mobile) — we run the API, user pays monthly. Target: $15–20/mo. Launch: month 3–4.
2. **Mobile app** (iOS + Android) — premium tier, in-app purchase. Target: $9.99/mo or $79.99/yr. Launch: month 5–6.
3. **Specialist marketplace** — Devi-Marketing, Devi-Dev, Devi-Fundraising (same agent, domain-tuned). Revenue share with skill creators. Launch: month 8+.

The free tier stays **free forever, BYO keys, forever**. We never charge for the open-source version. That's a brand promise, not a tactic.

---

## The cost reality

OpenRouter pricing (Nov 2025):
- Llama 3.1 8B (free tier): **$0**
- Llama 3.1 70B: ~$0.0006 per message
- Claude 3.5 Sonnet: ~$0.003 per message (input) + $0.015 (output) = ~$0.01 per message
- ElevenLabs: ~$0.02 per minute of voice

A typical user with 5 messages/day, 2 escalations to Claude, 1 voice check-in/day:
- ~$0.50/month in API costs
- We'd lose money at $5/mo. Break-even at $10–15/mo.

That's our floor. Below that, we subsidize users. Above that, sustainable.

---

## Phase 1: Now → 3 months (Free, BYO keys)

**What ships:**
- /playground (web) — current
- /demo (web) — current
- Landing + waitlist — current
- iOS / Android app (React Native + Expo) — not yet started
- Real OAuth + scheduled check-ins (instead of paste-token) — not yet started

**Revenue: $0.** This is the trust-building phase.

**Goal:** 5,000 active users. 200 paying waitlisters. Proof that people will connect real data and have real conversations.

**Why this matters:** if we can't get 5,000 users on the free version, the paid version won't work. Don't skip this phase.

---

## Phase 2: 3–6 months (Hosted Devi + BYO keys both available)

**What ships:**
- "Devi Cloud" mode — connect accounts, get daily check-ins via email/voice, no setup
- Mobile web optimized (PWA first, before native)
- Usage tracking on our infra
- Stripe billing

**Pricing tiers:**

| Tier | Price | What you get |
|---|---|---|
| **Free / OSS** | $0 | BYO keys. Bring your own LLM + voice. You pay providers directly. We charge nothing. Forever. |
| **Hosted Pro** | $20/mo | We provide LLM + voice. Daily check-ins scheduled. 100 messages/day with our keys. Up to 3 connected accounts. |
| **Hosted Unlimited** | $50/mo | Same, unlimited messages. Priority routing. Early access to new skills. |

**Revenue model:**
- $20/mo × 1,000 users = $20k MRR
- $50/mo × 200 users = $10k MRR
- **Phase 2 target: $30k MRR by month 6**

**Why $20:** the math. Our cost per active user is ~$3–8. At $20, gross margin is 60–85%. At $10, gross margin is 20–60% (depending on usage). At $5, we're losing money on heavy users.

---

## Phase 3: 6–12 months (Mobile-first)

Instagram is mobile. Most of our audience will discover us on their phone. The mobile app is the wedge.

**What ships:**
- iOS app (React Native + Expo)
- Android app (same)
- Push notifications (daily check-in, even when app is closed)
- Voice-first on mobile (the orb becomes the home screen)
- Apple Watch / widget for quick check-ins

**Pricing:**

| Tier | Price | What you get |
|---|---|---|
| **Free mobile** | $0 | 5 messages/day with our keys. Daily voice check-in. Limited skill access. |
| **Mobile Pro** | $9.99/mo or $79.99/yr | Unlimited messages. All skills. Push notifications. Voice customization. |
| **Mobile + Hosted Pro** | $24.99/mo | Everything in both tiers. |

**App store fees:** Apple takes 15–30%. Google takes 15–30%. So $9.99 → $7.50–8.50 net. Still healthy.

**Why mobile-first:** install rates are 3–5x higher than web signup rates. Daily active users on mobile are 2–3x higher. Push notifications have 40–60% open rates (vs. 20% for email). Mobile is the only way to actually be "in the loop" for the user.

**Phase 3 target: 10,000 mobile installs, 1,000 paying mobile users = $10k MRR mobile**

---

## Phase 4: 12+ months (Specialist marketplace)

Devi is a platform, not a product. The "skills" system we already built (lib/skills/) is the foundation.

**What ships:**
- Public skill registry. Anyone can publish a skill.
- Skill = a folder of: prompt module, triggers, optional tools/APIs.
- Revenue share: skill creators get 70% of revenue from users who enable that skill.
- Curated marketplace for: Devi-Marketing, Devi-Dev, Devi-Fundraising, Devi-Design, etc.

**Example:** A "Devi-Sales" skill that has 200 paying users at $15/mo extra. Creator gets $10.50/user/mo. We get $4.50.

**Why this matters:** the founder loneliness is universal, but the *work* is different for every founder. A designer building a portfolio site has different needs from a SaaS founder doing $20k MRR. Specialists let us serve both without forking the codebase.

**Phase 4 target: 50 published skills, 5,000 specialist users, $50k MRR marketplace**

---

## What we DON'T do

- ❌ **Don't sell ads.** Ever. Devi is a partner, not a billboard.
- ❌ **Don't sell user data.** Brand-killer.
- ❌ **Don't make the free tier useless.** BYO keys always works, always will.
- ❌ **Don't add usage limits that punish power users.** If someone uses Devi 100x/day, charge them more, don't throttle them.
- ❌ **Don't lock features behind enterprise tiers.** Solo founders are the audience.

---

## Charging users for the API: where it happens

**The user's question:** "we should provide our own api and charge users later in the paid version or mobile version, you plan how it would be better"

**The answer:** we charge when we add value the user can't get themselves. That value is:

1. **Convenience** — no setup, no API keys, no token management. (Mobile app, hosted Pro)
2. **Reliability** — our infra is up, theirs might not be. (Hosted)
3. **Orchestration** — we handle the routing, the OAuth dance, the daily scheduling. (Everything)
4. **Skills** — we curate the skills, the prompt quality, the safety. (Marketplace)

The OSS version has none of these. It's a tool, not a service. We charge for the service.

**Implementation:** the `/api/devi` route already supports BYO keys (current). When we launch hosted, we add a check: if the request has a valid session cookie, use `process.env.DEV_MASTER_KEY` instead of the user-provided key. Same code path, different auth.

That's why the current architecture is correct: the route is a thin proxy. Adding "we pay for it" is a one-line change.

---

## Pricing principles (for the team, not the user)

1. **Cover cost, then margin.** Don't price for what feels right. Price for the math.
2. **Annual = 30% off.** Standard SaaS. Encourages commitment, smooths cash flow.
3. **Free tier is generous, not punishing.** BYO keys = unlimited everything.
4. **No per-seat pricing.** Solo founders have 1 seat. Charge for usage, not people.
5. **No contracts.** Monthly cancel anytime. We earn the renewal every month.
6. **No "contact us for enterprise."** Enterprise is not the audience. Don't pretend.

---

## What I need from you (the founder)

- Decide: $20/mo or $15/mo for Pro? (My pick: $20, leave room for an annual discount)
- Decide: when do we launch hosted? (My pick: 3 months from now, after we hit 1,000 waitlisters)
- Decide: mobile-first or web-first for paid? (My pick: web first, mobile 3 months later)
- Decide: are we ready to add Stripe + auth to the codebase? (My pick: yes, but only after we hit 1,000 users — premature billing integration is a tax)

Until then: keep posting reels, grow the waitlist, ship the skills.
