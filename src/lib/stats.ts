import { cacheLife } from "next/cache";
import { profile } from "@/data/profile";

export type Day = { date: string; level: number; count: number };
export type GithubStats = {
  days: Day[];
  lastYear: number;
  repos: number | null;
  startOffset: number;
} | null;
export type LeetcodeStats = {
  solved: number;
  rating: number | null;
  contests: number;
} | null;

const WEEKS = 26;

export async function getGithubStats(): Promise<GithubStats> {
  "use cache";
  cacheLife("hours");
  try {
    const [contrib, user] = await Promise.all([
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`,
      ),
      fetch(`https://api.github.com/users/${profile.githubUser}`, {
        headers: { Accept: "application/vnd.github+json" },
      }),
    ]);
    if (!contrib.ok) return null;
    const c = (await contrib.json()) as {
      total: Record<string, number>;
      contributions: Day[];
    };
    const u = user.ok
      ? ((await user.json()) as { public_repos?: number })
      : null;
    const all = c.contributions;
    const last = all.slice(-WEEKS * 7);
    const startOffset = new Date(`${last[0].date}T00:00:00Z`).getUTCDay();
    return {
      days: last,
      lastYear: Object.values(c.total)[0] ?? 0,
      repos: u?.public_repos ?? null,
      startOffset,
    };
  } catch {
    return null;
  }
}

export async function getLeetcodeStats(): Promise<LeetcodeStats> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query:
          "query u($username:String!){matchedUser(username:$username){submitStatsGlobal{acSubmissionNum{difficulty count}}} userContestRanking(username:$username){rating attendedContestsCount}}",
        variables: { username: profile.leetcodeUser },
      }),
    });
    if (!res.ok) return null;
    const j = (await res.json()) as {
      data?: {
        matchedUser?: {
          submitStatsGlobal: {
            acSubmissionNum: { difficulty: string; count: number }[];
          };
        };
        userContestRanking?: {
          rating: number;
          attendedContestsCount: number;
        } | null;
      };
    };
    const all = j.data?.matchedUser?.submitStatsGlobal.acSubmissionNum.find(
      (x) => x.difficulty === "All",
    );
    if (!all) return null;
    const r = j.data?.userContestRanking;
    return {
      solved: all.count,
      rating: r ? Math.round(r.rating) : null,
      contests: r?.attendedContestsCount ?? 0,
    };
  } catch {
    return null;
  }
}
