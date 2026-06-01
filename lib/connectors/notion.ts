// Notion connector. User pastes an Internal Integration token
// (https://www.notion.so/my-integrations) and we fetch a summary of
// their recent pages. The user must share the integration with their
// pages — there's a "Connections" menu in Notion that they add the
// integration to. We tell them how in the playground UI.

const NOTION_API = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";

export type NotionPage = {
  id: string;
  title: string;
  url: string;
  lastEdited: string; // ISO
  excerpt: string; // first ~200 chars of content
};

export type NotionFetchResult = {
  workspace: string;
  pageCount: number;
  pages: NotionPage[];
  fetchedAt: string;
};

export async function fetchNotion(
  token: string
): Promise<NotionFetchResult> {
  if (!token || !token.startsWith("secret_") && !token.startsWith("ntn_")) {
    throw new Error(
      "Notion token should start with 'secret_' or 'ntn_'. Get one at notion.so/my-integrations."
    );
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    "Notion-Version": NOTION_VERSION,
    "Content-Type": "application/json",
  };

  // Search for all pages the integration has access to
  const searchRes = await fetch(`${NOTION_API}/search`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      page_size: 25,
      sort: { direction: "descending", timestamp: "last_edited_time" },
      filter: { value: "page", property: "object" },
    }),
  });

  if (!searchRes.ok) {
    const err = await searchRes.text().catch(() => "");
    if (searchRes.status === 401) {
      throw new Error(
        "Notion rejected the token. Make sure it's an Internal Integration token, not a public OAuth token."
      );
    }
    throw new Error(`Notion ${searchRes.status}: ${err.slice(0, 200)}`);
  }

  const searchData = await searchRes.json();
  const results: any[] = searchData.results ?? [];

  // Resolve titles + excerpts in parallel
  const pages: NotionPage[] = (
    await Promise.all(
      results.slice(0, 20).map(async (page: any) => {
        try {
          const title = extractTitle(page);
          const url = page.url ?? "";
          const lastEdited =
            page.last_edited_time ?? new Date().toISOString();

          // Pull a small excerpt from the page blocks
          let excerpt = "";
          try {
            const blocksRes = await fetch(
              `${NOTION_API}/blocks/${page.id}/children?page_size=10`,
              { headers }
            );
            if (blocksRes.ok) {
              const blocksData = await blocksRes.json();
              excerpt = blocksToText(blocksData.results ?? []).slice(0, 500);
            }
          } catch {
            // ignore excerpt failures
          }

          return {
            id: page.id,
            title: title || "Untitled",
            url,
            lastEdited,
            excerpt,
          };
        } catch {
          return null;
        }
      })
    )
  ).filter((p): p is NotionPage => p !== null);

  return {
    workspace: "your Notion",
    pageCount: pages.length,
    pages,
    fetchedAt: new Date().toISOString(),
  };
}

function extractTitle(page: any): string {
  const props = page.properties ?? {};
  for (const key of Object.keys(props)) {
    const p = props[key];
    if (p?.type === "title" && Array.isArray(p.title)) {
      return p.title.map((t: any) => t.plain_text).join("");
    }
  }
  return "";
}

function blocksToText(blocks: any[]): string {
  const parts: string[] = [];
  for (const b of blocks) {
    const rich = b?.[b.type]?.rich_text;
    if (Array.isArray(rich)) {
      const text = rich.map((t: any) => t.plain_text ?? "").join("");
      if (text.trim()) parts.push(text.trim());
    }
  }
  return parts.join("\n");
}

// Format fetched Notion data into a context string for the LLM
export function formatNotionContext(data: NotionFetchResult): string {
  if (data.pages.length === 0) {
    return `# Notion\n\n(no pages found — make sure your integration is shared with the pages you want Devi to see)\n`;
  }

  const lines = data.pages.map((p) => {
    const date = new Date(p.lastEdited).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    return `### ${p.title} (edited ${date})\n${p.excerpt || "(no text content)"}`;
  });

  return `# Notion — ${data.pageCount} recent pages\n\n${lines.join("\n\n")}\n`;
}
