# Devi

> The first AI co-founder that actually knows your work. Open source. BYO keys. Built for solo founders who are tired of building alone.

Devi reads your Notion, watches your GitHub, and talks to you like a real partner. She sends a daily voice check-in, surfaces things you'd miss working alone, and routes to stronger models when you need real strategy talk.

This repository is the **landing site + interactive demo** for the waitlist. The full product (OAuth, ingest, LLM routing, voice) is the next phase — see `positioning.md` for the product plan and the `/api/waitlist` route for the data model.

---

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** + **shadcn-style** primitives
- **Framer Motion** for the reveal animations
- **Supabase** for production data (optional in dev — falls back to a local JSON file)
- **ElevenLabs** + **OpenRouter** for the future voice + LLM routing (placeholders, not wired yet)

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

That's it. With both Supabase variables unset, the single-process dev server stores normalized, deduplicated signups in `data/local-waitlist.json`. Production requires durable Supabase storage. If it is unavailable, the form reports an error rather than claiming success. The endpoint stores addresses; it does not send confirmation email. Use only fictional addresses in development.

## Connect Supabase (required for production)

1. Create a Supabase project
2. Run the SQL in [`supabase/schema.sql`](./supabase/schema.sql) in the SQL editor
3. Copy `.env.example` → `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Verify the service role is server-only and enable row-level security before collecting addresses. Test a duplicate and a fresh signup before releasing.

Run `node --test tests/waitlist.test.cjs` after installing dependencies to check the route with isolated fixtures.

## Connect LLM + Voice (next phase)

1. `OPENROUTER_API_KEY` — one key, many models. Daily check-ins use Qwen 2.5 / Llama 3.1 (cheap). Strategy talks escalate to Claude or GPT-4.
2. `ELEVENLABS_API_KEY` + `ELEVENLABS_VOICE_ID` — clone a voice or pick from the library.

See `positioning.md` for the routing policy and the full product roadmap.

## Project structure

```
app/
  layout.tsx          # root layout, fonts (Inter + Instrument Serif), metadata
  page.tsx            # landing page composition
  globals.css         # tailwind + brand color tokens (cosmic, gold, cream, ink)
  demo/page.tsx       # full-screen chat demo
  api/waitlist/route.ts  # POST email, GET count (Supabase or local JSON)

components/
  brand/devi-mark.tsx     # the Devi wordmark + divine-mark
  devi/devi-orb.tsx       # the animated "she's listening" sphere
  devi/chat-demo.tsx      # interactive demo with scripted replies
  landing/                # hero, problem, how, checkins, voice, OSS, FAQ, waitlist
  ui/                     # button, input, textarea, card, badge (shadcn-style)

lib/
  utils.ts            # cn(), formatNumber()
  mock-data.ts        # what Devi actually says (used in checkins section + demo)

supabase/
  schema.sql          # waitlist, connections, conversations tables
```

## Build for production

```bash
npm run build
npm run start
```

Deploys cleanly to **Vercel** (zero config).

## What's intentionally NOT in v1

See the full list in [`positioning.md`](./positioning.md#what-we-are-not-building-in-v1). Highlights:

- ❌ Self-evolving / "writes its own integrations" — cool, not shippable
- ❌ "Has emotions" / mood detection — uncanny valley risk
- ❌ Mobile app — web responsive is enough
- ❌ Calendar/email integrations — Notion + GitHub are the loop for v1
- ❌ Multi-agent routing UI — one model + one escalation path is enough

## What IS in v1

- ✅ Beautiful, fast landing page
- ✅ Waitlist with graceful Supabase / local-JSON fallback
- ✅ Interactive chat demo that *feels* like Devi (orb, voice playback, context chips)
- ✅ Real check-in examples (not chatbot snippets)
- ✅ "Hear Devi" voice moment using the browser's Web Speech API
- ✅ Brand identity + content positioning ready for Instagram

## License

MIT. Bring your own keys, build your own Devi.
