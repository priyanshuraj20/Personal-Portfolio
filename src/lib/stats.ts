export const FALLBACK_STATS = {
  leetcode: {
    solved: 527,
    easySolved: 191,
    mediumSolved: 282,
    hardSolved: 54,
    ranking: 178693,
    topics: [
      { name: "Array", slug: "array", count: 294 },
      { name: "String", slug: "string", count: 95 },
      { name: "Hash Table", slug: "hash-table", count: 87 },
      { name: "Dynamic Programming", slug: "dynamic-programming", count: 76 },
      { name: "Depth-First Search", slug: "depth-first-search", count: 69 },
      { name: "Sorting", slug: "sorting", count: 68 },
      { name: "Math", slug: "math", count: 63 },
      { name: "Binary Search", slug: "binary-search", count: 62 },
      { name: "Tree", slug: "tree", count: 55 },
      { name: "Two Pointers", slug: "two-pointers", count: 53 },
      { name: "Breadth-First Search", slug: "breadth-first-search", count: 53 },
      { name: "Matrix", slug: "matrix", count: 52 }
    ]
  },
  codeforces: {
    rating: 989,
    maxRating: 989,
    rank: "newbie",
    solved: 29
  },
  codechef: {
    rating: 1149,
    stars: "1★",
    solved: 33,
    globalRank: 98562
  },
  github: {
    repos: 25
  }
};

// Timeout helper to prevent Vercel static build hangs when external platform APIs are slow or blocked
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 4000) {
  const signal = options.signal || AbortSignal.timeout(timeoutMs);
  return fetch(url, {
    ...options,
    signal
  });
}

export async function fetchLeetCode(username: string) {
  try {
    const res = await fetchWithTimeout("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      },
      body: JSON.stringify({
        query: `
          query userProblemsSolved($username: String!) {
            matchedUser(username: $username) {
              submitStats {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
              profile {
                ranking
              }
              tagProblemCounts {
                advanced { tagName tagSlug problemsSolved }
                intermediate { tagName tagSlug problemsSolved }
                fundamental { tagName tagSlug problemsSolved }
              }
            }
          }
        `,
        variables: { username }
      }),
      next: { revalidate: 3600 } // Cache for 1 hour
    }, 4000);
    
    if (!res.ok) throw new Error("LeetCode response not ok");
    const json = await res.json();
    const user = json.data?.matchedUser;
    if (!user) throw new Error("LeetCode user not found");

    const acSubmissions = user.submitStats?.acSubmissionNum || [];
    const solved = acSubmissions.find((s: any) => s.difficulty === "All")?.count || 527;
    const easySolved = acSubmissions.find((s: any) => s.difficulty === "Easy")?.count || 191;
    const mediumSolved = acSubmissions.find((s: any) => s.difficulty === "Medium")?.count || 282;
    const hardSolved = acSubmissions.find((s: any) => s.difficulty === "Hard")?.count || 54;
    const ranking = user.profile?.ranking || 178693;

    // Process tags into a unified topic list
    const tags = user.tagProblemCounts || {};
    const topicsMap = new Map<string, { name: string; slug: string; count: number }>();
    
    const addTags = (tagList: any[]) => {
      if (!tagList) return;
      tagList.forEach((t) => {
        const existing = topicsMap.get(t.tagSlug);
        if (existing) {
          existing.count = Math.max(existing.count, t.problemsSolved);
        } else {
          topicsMap.set(t.tagSlug, {
            name: t.tagName,
            slug: t.tagSlug,
            count: t.problemsSolved
          });
        }
      });
    };

    addTags(tags.fundamental || []);
    addTags(tags.intermediate || []);
    addTags(tags.advanced || []);

    const topics = Array.from(topicsMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 15);

    return {
      solved,
      easySolved,
      mediumSolved,
      hardSolved,
      ranking,
      topics: topics.length > 0 ? topics : FALLBACK_STATS.leetcode.topics
    };
  } catch (e) {
    console.error("LeetCode fetch error, using fallbacks:", e);
    return FALLBACK_STATS.leetcode;
  }
}

export async function fetchCodeforces(handle: string) {
  try {
    const [infoRes, statusRes] = await Promise.all([
      fetchWithTimeout(`https://codeforces.com/api/user.info?handles=${handle}`, { next: { revalidate: 3600 } }, 4000),
      fetchWithTimeout(`https://codeforces.com/api/user.status?handle=${handle}`, { next: { revalidate: 3600 } }, 4000)
    ]);

    if (!infoRes.ok || !statusRes.ok) throw new Error("Codeforces api response not ok");

    const infoData = await infoRes.json();
    const statusData = await statusRes.json();

    if (infoData.status !== "OK" || statusData.status !== "OK") {
      throw new Error("Codeforces api status not OK");
    }

    const user = infoData.result?.[0] || {};
    const rating = user.rating || 989;
    const maxRating = user.maxRating || 989;
    const rank = user.rank || "newbie";

    const solvedProblems = new Set<string>();
    statusData.result.forEach((sub: any) => {
      if (sub.verdict === "OK" && sub.problem) {
        solvedProblems.add(`${sub.problem.contestId}-${sub.problem.index}`);
      }
    });

    return {
      rating,
      maxRating,
      rank,
      solved: solvedProblems.size > 0 ? solvedProblems.size : 29
    };
  } catch (e) {
    console.error("Codeforces fetch error, using fallbacks:", e);
    return FALLBACK_STATS.codeforces;
  }
}

export async function fetchCodeChef(handle: string) {
  try {
    const res = await fetchWithTimeout(`https://www.codechef.com/users/${handle}`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      },
      next: { revalidate: 3600 }
    }, 4000);

    if (!res.ok) throw new Error("CodeChef response not ok");
    const html = await res.text();

    const ratingMatch = html.match(/class=["']rating-number["'][^>]*>\s*(\d+)/i);
    const rating = ratingMatch ? parseInt(ratingMatch[1]) : 1149;

    let stars = "1★";
    if (rating >= 2500) stars = "7★";
    else if (rating >= 2200) stars = "6★";
    else if (rating >= 2000) stars = "5★";
    else if (rating >= 1800) stars = "4★";
    else if (rating >= 1600) stars = "3★";
    else if (rating >= 1400) stars = "2★";

    const solvedMatch = html.match(/Fully Solved\s*\((\d+)\)/i) || 
                        html.match(/Problems Solved\s*:\s*(\d+)/i) || 
                        html.match(/Practice\s*\:\s*\(?(\d+)\)?/i);
    const solved = solvedMatch ? parseInt(solvedMatch[1]) : 33;

    const rankMatch = html.match(/<strong>\s*(\d+)\s*<\/strong>\s*<\/a>\s*Global Rank/i);
    const globalRank = rankMatch ? parseInt(rankMatch[1]) : 98562;

    return {
      rating,
      stars,
      solved,
      globalRank
    };
  } catch (e) {
    console.error("CodeChef fetch error, using fallbacks:", e);
    return FALLBACK_STATS.codechef;
  }
}

export async function fetchGitHub(username: string) {
  try {
    const res = await fetchWithTimeout(`https://api.github.com/users/${username}`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
      },
      next: { revalidate: 3600 }
    }, 4000);

    if (!res.ok) throw new Error("GitHub response not ok");
    const json = await res.json();
    return {
      repos: json.public_repos || 25
    };
  } catch (e) {
    console.error("GitHub fetch error, using fallbacks:", e);
    return FALLBACK_STATS.github;
  }
}

export async function getStats() {
  const [leetcode, codeforces, codechef, github] = await Promise.all([
    fetchLeetCode("Priyanshuagr2005"),
    fetchCodeforces("priyanshu2005"),
    fetchCodeChef("steam_steel_61"),
    fetchGitHub("priyanshuraj20")
  ]);

  return {
    leetcode,
    codeforces,
    codechef,
    github
  };
}
