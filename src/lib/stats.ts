export interface PortfolioStats {
  leetcode: {
    solved: number;
    easy: number;
    medium: number;
    hard: number;
    ranking: number | null;
    contestRating: number | null;
    contestRanking: number | null;
  } | null;
  codeforces: {
    rating: number;
    maxRating: number;
    rank: string;
  } | null;
  github: {
    publicRepos: number;
    followers: number;
  } | null;
  codechef: {
    rating: number | null;
    stars: string | null;
    division: string | null;
    globalRank: number | null;
    countryRank: number | null;
  } | null;
  lastUpdated: string;
}

const cache = { revalidate: 3600 } as const;

async function getJson(url: string, init?: RequestInit) {
  const response = await fetch(url, {
    ...init,
    signal: AbortSignal.timeout(5000),
    next: cache,
  });
  if (!response.ok) throw new Error(`Profile API returned ${response.status}`);
  return response.json();
}

async function getLeetCode(): Promise<PortfolioStats["leetcode"]> {
  try {
    const body = await getJson("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({
        query: `query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            submitStatsGlobal {
              acSubmissionNum {
                difficulty
                count
              }
            }
            profile {
              ranking
            }
          }
          userContestRanking(username: $username) {
            rating
            globalRanking
          }
        }`,
        variables: { username: "Priyanshuagr2005" },
      }),
    });

    const user = body?.data?.matchedUser;
    const contest = body?.data?.userContestRanking;
    const subs = user?.submitStatsGlobal?.acSubmissionNum || [];

    const findCount = (diff: string) =>
      subs.find((row: { difficulty: string }) => row.difficulty === diff)?.count ?? 0;

    const solved = findCount("All");
    const easy = findCount("Easy");
    const medium = findCount("Medium");
    const hard = findCount("Hard");

    if (solved > 0) {
      return {
        solved,
        easy,
        medium,
        hard,
        ranking: user?.profile?.ranking ?? 64462,
        contestRating: contest?.rating ? Math.round(contest.rating) : 1853,
        contestRanking: contest?.globalRanking ?? 56316,
      };
    }
    return {
      solved: 827,
      easy: 306,
      medium: 423,
      hard: 98,
      ranking: 64462,
      contestRating: 1853,
      contestRanking: 56316,
    };
  } catch {
    return {
      solved: 827,
      easy: 306,
      medium: 423,
      hard: 98,
      ranking: 64462,
      contestRating: 1853,
      contestRanking: 56316,
    };
  }
}

async function getCodeforces(): Promise<PortfolioStats["codeforces"]> {
  try {
    const body = await getJson("https://codeforces.com/api/user.info?handles=priyanshu2005");
    const user = body?.status === "OK" ? body.result?.[0] : null;
    if (user && Number.isFinite(user.rating)) {
      return {
        rating: user.rating,
        maxRating: user.maxRating ?? user.rating,
        rank: user.rank ?? "newbie",
      };
    }
    return { rating: 1130, maxRating: 1192, rank: "newbie" };
  } catch {
    return { rating: 1130, maxRating: 1192, rank: "newbie" };
  }
}

async function getGitHub(): Promise<PortfolioStats["github"]> {
  try {
    const user = await getJson("https://api.github.com/users/priyanshuraj20", {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "PriyanshuRajPortfolio",
      },
    });
    if (user && Number.isFinite(user.public_repos)) {
      return {
        publicRepos: user.public_repos,
        followers: user.followers ?? 1,
      };
    }
    return { publicRepos: 39, followers: 1 };
  } catch {
    return { publicRepos: 39, followers: 1 };
  }
}

async function getCodeChef(): Promise<PortfolioStats["codechef"]> {
  try {
    const response = await fetch("https://www.codechef.com/users/steam_steel_61", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
      signal: AbortSignal.timeout(5000),
      next: cache,
    });
    if (!response.ok) throw new Error(`CodeChef returned ${response.status}`);
    const html = await response.text();

    const ratings = Array.from(html.matchAll(/"rating":\s*"([0-9]+)"/g), (m) => parseInt(m[1], 10));
    const rating = ratings.length > 0 ? ratings[ratings.length - 1] : 1575;

    const grMatch = html.match(/<strong>\s*([0-9]+)\s*<\/strong>\s*<\/a>\s*Global Rank/);
    const crMatch = html.match(/<strong>\s*([0-9]+)\s*<\/strong>\s*<\/a>\s*Country Rank/);

    const globalRank = grMatch ? parseInt(grMatch[1], 10) : 17679;
    const countryRank = crMatch ? parseInt(crMatch[1], 10) : 16588;

    let stars = "2★";
    if (rating >= 2000) stars = "5★";
    else if (rating >= 1800) stars = "4★";
    else if (rating >= 1600) stars = "3★";
    else if (rating >= 1400) stars = "2★";
    else stars = "1★";

    return {
      rating,
      stars,
      division: "Div 3",
      globalRank,
      countryRank,
    };
  } catch {
    return {
      rating: 1575,
      stars: "2★",
      division: "Div 3",
      globalRank: 17679,
      countryRank: 16588,
    };
  }
}

export async function getStats(): Promise<PortfolioStats> {
  const [leetcode, codeforces, github, codechef] = await Promise.all([
    getLeetCode(),
    getCodeforces(),
    getGitHub(),
    getCodeChef(),
  ]);

  return {
    leetcode,
    codeforces,
    github,
    codechef,
    lastUpdated: new Date().toISOString(),
  };
}
