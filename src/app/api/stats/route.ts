import { NextResponse } from "next/server";
import { getStats } from "@/lib/stats";

export const dynamic = "force-dynamic";

interface CacheData {
  data: any;
  timestamp: number;
}

let statsCache: CacheData | null = null;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour cache duration

export async function GET() {
  const now = Date.now();

  if (statsCache && (now - statsCache.timestamp < CACHE_DURATION)) {
    return NextResponse.json(statsCache.data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600"
      }
    });
  }

  const responseData = await getStats();

  statsCache = {
    data: responseData,
    timestamp: now
  };

  return NextResponse.json(responseData, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600"
    }
  });
}
