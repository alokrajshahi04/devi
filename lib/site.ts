// Single source of truth for site-wide config (links, social, brand).
// Update these when you have your real handles / domain.

export const SITE = {
  name: "Devi",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://devi.ai",
  description:
    "The AI co-founder that actually knows your work. Open source. BYO keys.",
  social: {
    instagram: "https://instagram.com/devi.ai",
    // TODO: replace with your real handle when you have it.
    // instagram: "https://instagram.com/yourhandle",
    twitter: "https://twitter.com/devi_ai",
    github: "https://github.com/alokrajshahi04/devi",
    linkedin: "https://linkedin.com/company/devi-ai",
  },
  founder: {
    name: "Alok R.", // TODO: your name
    handle: "@devi.ai", // TODO: your IG handle
    bio: "Building Devi to help independent founders turn unfinished work into concrete next steps.",
  },
  hashtags: [
    "#buildinpublic",
    "#solofounder",
    "#indiehacker",
    "#aicofounder",
    "#devi",
  ],
};

export const INSTAGRAM_HANDLE = "@devi.ai";
