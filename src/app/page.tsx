import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Bot,
  Code2,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  MapPin,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  CodeChefIcon,
  CodeforcesIcon,
  GithubIcon,
  LeetCodeIcon,
  LinkedinIcon,
} from "@/components/icons";
import { HeroDesk } from "@/components/hero-desk";
import { LiveClock } from "@/components/live-clock";
import { PortfolioExplorer } from "@/components/portfolio-explorer";
import { ProjectCards } from "@/components/project-cards";
import { ContactSection } from "@/components/contact-section";
import { getStats } from "@/lib/stats";

export const revalidate = 3600;

const TOOLBOX_DRAWERS = [
  {
    title: "Languages",
    icon: Code2,
    iconBg: "#f5cb42",
    pillBg: "#f5cb42",
    pillColor: "#141413",
    items: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "AI & Generative AI",
    icon: Bot,
    iconBg: "#3b4eff",
    iconColor: "#ffffff",
    pillBg: "#3b4eff",
    pillColor: "#ffffff",
    items: ["LLMs", "LangChain", "LangGraph", "RAG", "AI Agents", "Prompt Engineering"],
  },
  {
    title: "Backend",
    icon: Server,
    iconBg: "#b7e04d",
    pillBg: "#b7e04d",
    pillColor: "#141413",
    items: ["Node.js", "Express.js", "FastAPI"],
  },
  {
    title: "Frontend",
    icon: Layout,
    iconBg: "#e36446",
    iconColor: "#ffffff",
    pillBg: "#e36446",
    pillColor: "#ffffff",
    items: ["React.js", "HTML", "CSS"],
  },
  {
    title: "Databases",
    icon: Database,
    iconBg: "#f5cb42",
    pillBg: "#f5cb42",
    pillColor: "#141413",
    items: ["MongoDB", "MySQL", "Redis"],
  },
  {
    title: "Core CS",
    icon: Layers,
    iconBg: "#3b4eff",
    iconColor: "#ffffff",
    pillBg: "#3b4eff",
    pillColor: "#ffffff",
    items: ["DSA", "OOP", "DBMS", "OS"],
  },
  {
    title: "Tools",
    icon: Wrench,
    iconBg: "#f29dc3",
    pillBg: "#f29dc3",
    pillColor: "#141413",
    items: ["Git", "GitHub", "Postman", "VS Code", "Antigravity", "Claude", "ChatGPT"],
  },
];

const CERTIFICATIONS = [
  {
    number: "01",
    name: "Python",
    issuer: "IBM Developer Skills Network",
    focus: "Python programming, data structures & scripting foundations",
    url: "https://drive.google.com/file/d/1claiq7tzLafwzRwWLvnLqEZ9IYSppTi_/view?usp=sharing",
    color: "#f5cb42",
    textColor: "#141413",
  },
  {
    number: "02",
    name: "Claude Code 101",
    issuer: "Anthropic Academy",
    focus: "Agentic coding workflows, tool use & prompt engineering",
    url: "https://drive.google.com/file/d/1tiR8Y1ETs5z1JwoH-OuCPXMAyqZVq9T3/view?usp=sharing",
    color: "#e36446",
    textColor: "#ffffff",
  },
  {
    number: "03",
    name: "Java (Basic)",
    issuer: "HackerRank",
    focus: "Core Java syntax, OOP principles & algorithmic problem solving",
    url: "https://www.hackerrank.com/certificates/c5b9345fb627",
    color: "#b7e04d",
    textColor: "#141413",
  },
  {
    number: "04",
    name: "AI Fundamentals",
    issuer: "Cisco",
    focus: "Machine learning concepts, neural networks & modern AI ethics",
    url: "https://drive.google.com/file/d/1tLOgWXwG_GUq-fTSxiMoHt3DKQbdWfbp/view?usp=sharing",
    color: "#3b4eff",
    textColor: "#ffffff",
  },
];

const EXPERTISE = [
  {
    title: "AI & Multi-Agent Pipelines",
    desc: "Parallel LangGraph workflows, RAG systems, drug normalization, and deterministic rule-based scoring.",
    icon: Cpu,
    bg: "#3b4eff",
    color: "#ffffff",
  },
  {
    title: "Scalable Backend Systems",
    desc: "FastAPI & Node.js REST APIs, BullMQ async workers, Redis caching/blacklisting, and hardened RBAC/CSRF.",
    icon: Terminal,
    bg: "#b7e04d",
    color: "#141413",
  },
  {
    title: "Full-Stack Delivery",
    desc: "Responsive React.js interfaces, Socket.IO real-time messaging, Razorpay integration, and SSE streaming.",
    icon: Globe,
    bg: "#e36446",
    color: "#ffffff",
  },
];

export default async function Home() {
  const stats = await getStats();
  const updatedLabel = stats.lastUpdated
    ? new Date(stats.lastUpdated).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently";

  return (
    <>
      {/* ─── HERO ─── */}
      <section id="home" className="section-wrap hero-grid">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <p className="hero-greeting !mb-0">hey there, I&apos;m</p>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[var(--border-ink)] bg-[#d9f99d] font-mono-code text-[10px] font-bold shadow-[2px_2px_0px_#141413]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              OPEN TO SDE INTERNSHIPS
            </span>
          </div>
          <h1 className="hero-name">
            Priyanshu
            <br />
            Raj<span className="hero-name-dot">.</span>
          </h1>

          <p className="hero-bio">
            B.Tech CSE undergraduate at Parul University building full-stack and{" "}
            <span className="wavy-underline">AI-powered applications</span> with
            Python, FastAPI, React.js, and Node.js &mdash; focused on{" "}
            <span className="wavy-underline">
              LangGraph, RAG &amp; scalable backends
            </span>
            .
          </p>

          <div className="hero-meta-strip">
            <span className="meta-chip">
              <GraduationCap size={13} />
              <span>B.Tech CSE @ Parul University (8.72 CGPA)</span>
            </span>
            <span className="meta-chip">
              <MapPin size={12} />
              <span>Vadodara, India</span>
            </span>
            <LiveClock />
          </div>

          <div className="hero-cta-row">
            <a href="#explore" className="neo-pill neo-pill-cobalt">
              Explore my brief <ArrowDown size={15} />
            </a>
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-pill"
            >
              Resume <ArrowUpRight size={15} />
            </a>
            <a
              href="https://github.com/priyanshuraj20"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-pill"
            >
              <GithubIcon size={15} /> GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/priyanshuraj2005"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-pill"
            >
              <LinkedinIcon size={15} /> LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <HeroDesk />
      </section>

      {/* ─── 01: BRIEF / INTERACTIVE EXPLORER ─── */}
      <section id="explore" className="section-wrap editorial-section">
        <div className="split-grid">
          <div className="sticky-meta">
            <span className="section-tag">01 &middot; brief</span>
            <h2 className="section-heading-lg">
              Skip the CV.
              <br />
              <span className="text-[var(--accent-cobalt)]">Query my work.</span>
            </h2>
            <p className="section-aside-hand">
              (deterministic local router &mdash; zero API keys or fluff)
            </p>
          </div>

          <PortfolioExplorer stats={stats} />
        </div>
      </section>

      {/* ─── 02: LIVE CODING METRICS, ACHIEVEMENTS & CERTIFICATIONS ─── */}
      <section id="metrics" className="section-wrap editorial-section">
        <div className="split-grid">
          <div className="sticky-meta">
            <span className="section-tag">02 &middot; metrics</span>
            <h2 className="section-heading-lg">
              Proof in
              <br />
              numbers.
            </h2>
            <p className="section-aside-hand mb-4">
              (live telemetry, refreshed hourly)
            </p>
            <p className="font-mono-code text-[11px] text-[var(--ink-muted)]">
              Last synced: {updatedLabel}
            </p>
          </div>

          <div>
            <div className="metrics-grid">
              {/* LeetCode */}
              <div className="metric-neo-card">
                <div className="metric-top-bar">
                  <span
                    className="metric-platform-pill"
                    style={{ backgroundColor: "#f5cb42" }}
                  >
                    <LeetCodeIcon size={14} /> LeetCode
                  </span>
                  <a
                    href="https://leetcode.com/u/Priyanshuagr2005/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-code text-xs text-[var(--ink-secondary)] hover:underline inline-flex items-center gap-1"
                  >
                    @Priyanshuagr2005 <ArrowUpRight size={12} />
                  </a>
                </div>
                <div>
                  <div className="metric-big-num">
                    {stats.leetcode?.solved ?? 827}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] font-mono-code mt-1">
                    Problems Solved &middot; Peak Rating 1908 (Top 6.43%)
                  </div>
                </div>
                <div className="metric-sub-grid">
                  <div>
                    <div className="metric-sub-label">Easy / Med / Hard</div>
                    <div className="metric-sub-val">
                      {stats.leetcode?.easy ?? 306} /{" "}
                      {stats.leetcode?.medium ?? 423} /{" "}
                      {stats.leetcode?.hard ?? 98}
                    </div>
                  </div>
                  <div>
                    <div className="metric-sub-label">Current Contest</div>
                    <div className="metric-sub-val">
                      {stats.leetcode?.contestRating ?? 1853}
                    </div>
                  </div>
                </div>
              </div>

              {/* CodeChef */}
              <div className="metric-neo-card">
                <div className="metric-top-bar">
                  <span
                    className="metric-platform-pill"
                    style={{ backgroundColor: "#b7e04d" }}
                  >
                    <CodeChefIcon size={14} /> CodeChef
                  </span>
                  <a
                    href="https://www.codechef.com/users/steam_steel_61"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-code text-xs text-[var(--ink-secondary)] hover:underline inline-flex items-center gap-1"
                  >
                    @steam_steel_61 <ArrowUpRight size={12} />
                  </a>
                </div>
                <div>
                  <div className="metric-big-num">
                    {stats.codechef?.rating ?? 1575}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] font-mono-code mt-1">
                    {stats.codechef?.stars ?? "2★"} &middot;{" "}
                    {stats.codechef?.division ?? "Div 3"}
                  </div>
                </div>
                <div className="metric-sub-grid">
                  <div>
                    <div className="metric-sub-label">Global Rank</div>
                    <div className="metric-sub-val">
                      {stats.codechef?.globalRank
                        ? stats.codechef.globalRank.toLocaleString()
                        : "17,679"}
                    </div>
                  </div>
                  <div>
                    <div className="metric-sub-label">Country Rank</div>
                    <div className="metric-sub-val">
                      {stats.codechef?.countryRank
                        ? stats.codechef.countryRank.toLocaleString()
                        : "16,588"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Codeforces */}
              <div className="metric-neo-card">
                <div className="metric-top-bar">
                  <span
                    className="metric-platform-pill"
                    style={{ backgroundColor: "#3b4eff", color: "#ffffff" }}
                  >
                    <CodeforcesIcon size={14} /> Codeforces
                  </span>
                  <a
                    href="https://codeforces.com/profile/priyanshu2005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-code text-xs text-[var(--ink-secondary)] hover:underline inline-flex items-center gap-1"
                  >
                    @priyanshu2005 <ArrowUpRight size={12} />
                  </a>
                </div>
                <div>
                  <div className="metric-big-num">
                    {stats.codeforces?.rating ?? 1130}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] font-mono-code mt-1">
                    Current Rating (Max {stats.codeforces?.maxRating ?? 1192})
                  </div>
                </div>
                <div className="metric-sub-grid">
                  <div>
                    <div className="metric-sub-label">Rank</div>
                    <div className="metric-sub-val capitalize">
                      {stats.codeforces?.rank ?? "Newbie"}
                    </div>
                  </div>
                  <div>
                    <div className="metric-sub-label">Contests</div>
                    <div className="metric-sub-val">Div. 2 / Div. 3</div>
                  </div>
                </div>
              </div>

              {/* GitHub */}
              <div className="metric-neo-card">
                <div className="metric-top-bar">
                  <span
                    className="metric-platform-pill"
                    style={{ backgroundColor: "#f29dc3" }}
                  >
                    <GithubIcon size={14} /> GitHub
                  </span>
                  <a
                    href="https://github.com/priyanshuraj20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-code text-xs text-[var(--ink-secondary)] hover:underline inline-flex items-center gap-1"
                  >
                    @priyanshuraj20 <ArrowUpRight size={12} />
                  </a>
                </div>
                <div>
                  <div className="metric-big-num">
                    {stats.github?.publicRepos ?? 39}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] font-mono-code mt-1">
                    Public Repositories
                  </div>
                </div>
                <div className="metric-sub-grid">
                  <div>
                    <div className="metric-sub-label">Core Languages</div>
                    <div className="metric-sub-val">Java · Python · JS</div>
                  </div>
                  <div>
                    <div className="metric-sub-label">Followers</div>
                    <div className="metric-sub-val">
                      {stats.github?.followers ?? 1}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic & Resume Achievements Banner */}
            <div className="academic-banner">
              <div>
                <div className="metric-sub-label">Education</div>
                <div className="text-sm font-bold mt-0.5">Parul University</div>
                <div className="text-xs text-[var(--ink-muted)]">
                  May 2024 &ndash; Apr 2028
                </div>
              </div>
              <div>
                <div className="metric-sub-label">CGPA</div>
                <div className="text-sm font-bold mt-0.5">8.72 / 10</div>
                <div className="text-xs text-[var(--ink-muted)]">
                  B.Tech CSE
                </div>
              </div>
              <div>
                <div className="metric-sub-label">DSA Aggregate</div>
                <div className="text-sm font-bold mt-0.5">1000+ Solved</div>
                <div className="text-xs text-[var(--ink-muted)]">
                  LeetCode · GFG · CodeChef
                </div>
              </div>
              <div>
                <div className="metric-sub-label">Flipkart GRiD 8.0</div>
                <div className="text-sm font-bold mt-0.5">Pre-Finalist</div>
                <div className="text-xs text-[var(--ink-muted)]">
                  National Coding Challenge
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 03: SELECTED WORK (FLIP CARDS) ─── */}
      <section id="work" className="section-wrap editorial-section">
        <div className="mb-10">
          <span className="section-tag">03 &middot; work</span>
          <div className="flex flex-wrap items-end justify-between gap-4 mt-3">
            <h2 className="section-heading-lg !my-0">Things I&apos;ve built.</h2>
            <p className="section-aside-hand">
              (click &ldquo;flip for architecture&rdquo; on any card)
            </p>
          </div>
        </div>

        <ProjectCards />
      </section>

      {/* ─── 04: TOOLBOX (STICKER DRAWER) ─── */}
      <section id="toolbox" className="section-wrap editorial-section">
        <div className="split-grid">
          <div className="sticky-meta">
            <span className="section-tag">04 &middot; toolbox</span>
            <h2 className="section-heading-lg">
              My sticker
              <br />
              drawer.
            </h2>
            <p className="section-aside-hand">
              (every skill straight from my resume)
            </p>
          </div>

          <div>
            <div className="sticker-drawer">
              {TOOLBOX_DRAWERS.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.title} className="drawer-compartment">
                    <div className="compartment-header">
                      <span
                        className="compartment-icon"
                        style={{
                          backgroundColor: group.iconBg,
                          color: group.iconColor ?? "#141413",
                        }}
                      >
                        <Icon size={14} />
                      </span>
                      <span>{group.title}</span>
                    </div>

                    <div className="drawer-stickers">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="drawer-sticker-pill"
                          style={{
                            backgroundColor: group.pillBg,
                            color: group.pillColor,
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <h3 className="text-base font-bold mt-8 mb-3">
              Additional engineering focus
            </h3>
            <div className="expertise-grid">
              {EXPERTISE.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="expertise-card">
                    <span
                      className="compartment-icon mb-3"
                      style={{ backgroundColor: item.bg, color: item.color }}
                    >
                      <Icon size={14} />
                    </span>
                    <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 05: CERTIFICATIONS ─── */}
      <section id="certifications" className="section-wrap editorial-section">
        <div className="split-grid">
          <div className="sticky-meta">
            <span className="section-tag">05 &middot; certifications</span>
            <h2 className="section-heading-lg">
              Verified
              <br />
              credentials.
            </h2>
            <p className="section-aside-hand">
              (click any card to open the official certificate)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.name}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-card p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-transform"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="px-2.5 py-0.5 rounded-full border border-[var(--border-ink)] font-mono-code text-[11px] font-bold"
                      style={{
                        backgroundColor: cert.color,
                        color: cert.textColor,
                      }}
                    >
                      {cert.number}
                    </span>
                    <Award size={16} className="text-[var(--ink-muted)]" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">
                    {cert.name}
                  </h3>
                  <p className="font-mono-code text-xs text-[var(--ink-secondary)] mt-0.5">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] mt-2 leading-relaxed">
                    {cert.focus}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/10 flex items-center justify-between font-mono-code text-xs font-semibold">
                  <span>View Certificate</span>
                  <ArrowUpRight size={14} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 06: CONTACT ─── */}
      <section id="contact" className="section-wrap editorial-section">
        <ContactSection />
      </section>
    </>
  );
}
