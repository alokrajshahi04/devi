// GitHub connector. User pastes a fine-grained Personal Access Token
// (https://github.com/settings/tokens?type=beta) with read access to
// the repos they want Devi to see.

const GH_API = "https://api.github.com";

export type GitHubCommit = {
  sha: string;
  message: string;
  date: string;
  repo: string;
  url: string;
};

export type GitHubPr = {
  number: number;
  title: string;
  state: "open" | "closed" | "merged";
  repo: string;
  url: string;
  createdAt: string;
};

export type GitHubFetchResult = {
  user: string;
  repoCount: number;
  repos: { name: string; fullName: string; description: string | null }[];
  recentCommits: GitHubCommit[];
  openPrs: GitHubPr[];
  fetchedAt: string;
};

export async function fetchGitHub(
  token: string,
  options: { maxRepos?: number; maxCommits?: number } = {}
): Promise<GitHubFetchResult> {
  const { maxRepos = 5, maxCommits = 30 } = options;

  if (!token) {
    throw new Error("Missing GitHub token");
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "Devi-AI",
  };

  // Verify token + get user
  const userRes = await fetch(`${GH_API}/user`, { headers });
  if (!userRes.ok) {
    if (userRes.status === 401) {
      throw new Error(
        "GitHub rejected the token. Check it has the right scopes (Contents, Metadata, Pull requests: read)."
      );
    }
    throw new Error(`GitHub ${userRes.status}: ${userRes.statusText}`);
  }
  const user = await userRes.json();

  // List user's most recently updated repos
  const reposRes = await fetch(
    `${GH_API}/user/repos?per_page=${maxRepos}&sort=updated&affiliation=owner,collaborator,organization_member`,
    { headers }
  );
  if (!reposRes.ok) {
    throw new Error(`GitHub repos ${reposRes.status}: ${reposRes.statusText}`);
  }
  const allRepos: any[] = await reposRes.json();
  const repos = allRepos
    .filter((r) => !r.archived && !r.fork)
    .slice(0, maxRepos)
    .map((r) => ({
      name: r.name,
      fullName: r.full_name,
      description: r.description,
    }));

  // Fetch recent commits across these repos in parallel
  const commitPromises = repos.map(async (r) => {
    try {
      const res = await fetch(
        `${GH_API}/repos/${r.fullName}/commits?per_page=10`,
        { headers }
      );
      if (!res.ok) return [];
      const data = await res.json();
      return (data as any[]).map((c) => ({
        sha: c.sha?.slice(0, 7) ?? "",
        message: (c.commit?.message ?? "").split("\n")[0].slice(0, 120),
        date: c.commit?.author?.date ?? new Date().toISOString(),
        repo: r.name,
        url: c.html_url ?? "",
      }));
    } catch {
      return [];
    }
  });

  // Fetch open PRs across these repos
  const prPromises = repos.map(async (r) => {
    try {
      const res = await fetch(
        `${GH_API}/repos/${r.fullName}/pulls?state=open&per_page=5`,
        { headers }
      );
      if (!res.ok) return [];
      const data = await res.json();
      return (data as any[]).map((p) => ({
        number: p.number,
        title: (p.title ?? "").slice(0, 120),
        state: "open" as const,
        repo: r.name,
        url: p.html_url ?? "",
        createdAt: p.created_at ?? new Date().toISOString(),
      }));
    } catch {
      return [];
    }
  });

  const [commitLists, prLists] = await Promise.all([
    Promise.all(commitPromises),
    Promise.all(prPromises),
  ]);

  const recentCommits = commitLists
    .flat()
    .sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, maxCommits);

  const openPrs = prLists.flat().slice(0, 20);

  return {
    user: user.login ?? "you",
    repoCount: repos.length,
    repos,
    recentCommits,
    openPrs,
    fetchedAt: new Date().toISOString(),
  };
}

// Format fetched GitHub data into a context string for the LLM
export function formatGitHubContext(data: GitHubFetchResult): string {
  if (data.repos.length === 0) {
    return `# GitHub\n\n(no repos accessible — check the token's repo scope)\n`;
  }

  const reposList = data.repos
    .map((r) => `- ${r.fullName}${r.description ? ` — ${r.description}` : ""}`)
    .join("\n");

  const commitsList = data.recentCommits
    .map(
      (c) =>
        `- ${c.repo}@${c.sha} (${new Date(c.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}): ${c.message}`
    )
    .join("\n");

  const prsList =
    data.openPrs.length > 0
      ? data.openPrs
          .map(
            (p) =>
              `- ${p.repo}#${p.number}: ${p.title} (opened ${new Date(p.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })})`
          )
          .join("\n")
      : "(no open PRs)";

  return `# GitHub — @${data.user} (${data.repoCount} active repos)\n\n## Repos\n${reposList}\n\n## Recent commits (${data.recentCommits.length})\n${commitsList}\n\n## Open PRs (${data.openPrs.length})\n${prsList}\n`;
}
