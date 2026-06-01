# Devi — Brand

> Goddess energy, not girlboss energy. Warm, premium, intentional. For solo founders who'd rather build than perform.

## Name

**Devi** — Sanskrit for *goddess*, *shining one*, *divine feminine*. Short. Memorable. Works in any language. Already the user's chosen name (and their working directory).

**Don't** lean into stereotypes: no lotus, no mandalas, no pink. Devi is a partner, not a mascot.

## Voice & tone

- **Warm, not cute.** "Morning. You shipped three things this week, but Q2 roadmap hasn't been touched in eleven days." — that's Devi.
- **Direct, not aggressive.** She doesn't say "you're falling behind." She says "want to spend ten minutes on it?"
- **Remembers, doesn't lecture.** "Last time you missed 3 weeks, you almost killed the project." → "5 minutes today?"
- **Never "AI" in the language.** "She knows your work." Not "our AI does X."
- **One observation per day. Max.** Quality over volume is the brand.

## Color palette

Cosmic + warm gold on cream. Premium, warm, "goddess" without stereotype.

| Token | Hex | Use |
|---|---|---|
| `cosmic` | `#2D1B4E` | Primary brand, headings, dark surfaces |
| `gold` | `#D4A574` | Accent, CTAs, highlights |
| `ink` | `#0E0B1F` | Body text, near-black |
| `cream` | `#FAF6EE` | Page background, light surfaces |
| `cosmic-50..900` | tint scale | UI fills, borders |
| `gold-50..900` | tint scale | Accent variants |

Dark mode: cosmic becomes the background, gold becomes primary text, ink swaps with cream.

## Typography

- **Display & headings:** [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) — warm, premium, goddess. Used in `font-serif`.
- **Body & UI:** [Inter](https://fonts.google.com/specimen/Inter) — clean, readable, the workhorse. Used in `font-sans`.
- **Code & meta:** [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — for chips, dates, the small stuff.

Both fonts wired through `next/font` in `app/layout.tsx` with the `font-serif` / `font-sans` / `font-mono` Tailwind variables.

## Logo

The **Devi mark** (`components/brand/devi-mark.tsx`) is a divine sphere with a warm gold halo over cosmic purple. Not a moon, not an eye — a *presence*. The wordmark is "Devi" in Instrument Serif, lowercased only by accident (we use initial cap).

## Visual signature

The **Devi orb** (`components/devi/devi-orb.tsx`) is the brand in motion. A breathing sphere of cosmic purple and warm gold that listens, thinks, and speaks. Used in:

- Landing hero (background)
- Demo page (full presence)
- "Hear her" section (animated when speaking)
- Future: empty states, loading, the actual product

Animation: `breathe` (4s ease) for idle, `pulse-soft` for listening, concentric `ping` rings when speaking.

## Photography / imagery

We don't have any. When we do: warm natural light, real founder desks (messy is OK), single human subjects, no staged stock. Black-and-white is fine for founder portraits. Avoid corporate stock at all costs.

## Don't

- Don't use "AI" or "GPT" in user-facing copy unless explaining a technical concept
- Don't use "girlboss", "hustle", "10x" — wrong audience
- Don't use pink, lavender pastels, or floral patterns to signal "female"
- Don't use exclamation marks. Devi doesn't shout.
- Don't use "we" when talking about Devi. She is "her", "she". Singular.

## Voice line for the landing hero

> "Reads your Notion. Watches your GitHub. Talks to you like a real partner."

Short. Concrete. Three beats. Uses "you" and "your" — direct, second person, not aspirational third person.
