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
    github: "https://github.com/devi-ai/devi",
    linkedin: "https://linkedin.com/company/devi-ai",
  },
  founder: {
    name: "Alok R.", // TODO: your name
    handle: "@devi.ai", // TODO: your IG handle
    bio: "Solo founder building Devi. Previously [your background]. Lives in the lonely zone of building alone and decided to build his way out.",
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
