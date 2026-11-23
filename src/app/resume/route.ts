import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  // Option 1: External Cloud / Drive URL (if configured in env)
  const externalUrl = process.env.RESUME_URL || process.env.NEXT_PUBLIC_RESUME_URL;
  if (externalUrl && externalUrl.trim().startsWith("http")) {
    return NextResponse.redirect(externalUrl.trim(), {
      status: 307,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  }

  // Option 2: Local PDF file in /public directory
  const publicDir = path.join(process.cwd(), "public");

  // Priority order of file names to inspect
  const candidateNames = [
    "resume.pdf",
    "Priyanshu_Raj_Resume.pdf",
    "Priyanshu_Resume.pdf",
    "cv.pdf",
  ];

  let resolvedPath: string | null = null;

  for (const name of candidateNames) {
    const candidatePath = path.join(publicDir, name);
    if (fs.existsSync(candidatePath)) {
      resolvedPath = candidatePath;
      break;
    }
  }

  // Fallback: search for any .pdf with 'resume' or 'cv' in public folder
  if (!resolvedPath && fs.existsSync(publicDir)) {
    try {
      const allFiles = fs.readdirSync(publicDir);
      const match = allFiles.find(
        (f) =>
          f.toLowerCase().endsWith(".pdf") &&
          (f.toLowerCase().includes("resume") || f.toLowerCase().includes("cv"))
      );
      if (match) {
        resolvedPath = path.join(publicDir, match);
      }
    } catch {
      // Ignore directory read errors
    }
  }

  if (!resolvedPath || !fs.existsSync(resolvedPath)) {
    return new NextResponse(
      "Resume document not found. Please contact itzpriyanshudev@gmail.com for the latest resume copy.",
      {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      }
    );
  }

  try {
    const fileBuffer = fs.readFileSync(resolvedPath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="Priyanshu_Raj_Resume.pdf"',
        // Prevent aggressive browser caching so updates appear immediately
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    });
  } catch (err) {
    console.error("Failed to read resume file:", err);
    return new NextResponse("Error reading resume file.", { status: 500 });
  }
}
