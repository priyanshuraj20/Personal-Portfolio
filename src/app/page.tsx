import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import {
  GithubIcon,
  LinkedinIcon,
  LeetCodeIcon,
  CodeforcesIcon,
  CodeChefIcon,
  ReactTechIcon,
  NextjsTechIcon,
  TypescriptTechIcon,
  JavaTechIcon,
  PythonTechIcon,
  PostgresqlTechIcon,
  RedisTechIcon,
  DockerTechIcon,
} from "@/components/icons";
import { getStats } from "@/lib/stats";

export const revalidate = 3600;

const projects = [
  {
    number: "01",
    title: "Voxa AI",
    tagline: "Multilingual Speech Translation Platform",
    description:
      "A real-time multilingual speech translation engine for live browser audio, streaming transcription, translation, and natural speech synthesis via WebSockets. Includes automated PDF translation and a companion Chrome extension.",
    image: "/voxaai.png",
    alt: "Voxa AI application interface",
    stack: ["Next.js", "FastAPI", "WebSockets", "Whisper", "Gemini AI"],
    github: "https://github.com/priyanshuraj20/Voxa-ai",
    live: "https://voxa-ai-two.vercel.app/",
  },
  {
    number: "02",
    title: "Rentora",
    tagline: "High-Throughput P2P Rental Marketplace",
    description:
      "Full-stack rental platform featuring MongoDB 2dsphere geo-spatial discovery, room-isolated Socket.io chat per booking, server-side Razorpay order creation with HMAC SHA256 verification, Elasticsearch with automatic MongoDB regex fallback, and BullMQ background task workers.",
    image: "/rentora.png",
    alt: "Rentora rental marketplace preview",
    stack: ["Node.js", "Express", "MongoDB", "Redis", "Socket.io", "BullMQ"],
    github: "https://github.com/priyanshuraj20/Rentora",
    live: "https://rentora-sandy.vercel.app/",
  },
  {
    number: "03",
    title: "VyaparAI",
    tagline: "WhatsApp Business AI Assistant",
    description:
      "Conversational WhatsApp assistant powered by an Agentic AI planner tool-calling loop. Parses handwritten OCR bills, transcribes voice notes via Whisper, tracks customer credit ledgers in PostgreSQL, and maintains temporary multi-turn confirmation state in Redis.",
    image: "/vyaparai.png",
    alt: "VyaparAI WhatsApp assistant preview",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "WhatsApp API", "Groq"],
    github: "https://github.com/priyanshuraj20/VyaparAi",
    live: "https://vyaparai-jge7.onrender.com/",
  },
  {
    number: "04",
    title: "HealthBridge",
    tagline: "AI-Powered Healthcare & Hospital Management",
    description:
      "Comprehensive healthcare access platform managing patient and hospital workflows, role-based authentication, doctor scheduling, online payments, and secure medical record storage.",
    image: "/healthbridge.png",
    alt: "HealthBridge medical platform interface",
    stack: ["React", "Express", "PostgreSQL", "Prisma ORM", "Tailwind CSS"],
    github: "https://github.com/priyanshuraj20/HealthBridge-AI-powered-Healthcare-Access-Hospital-Management-Platform",
    live: "https://hospital-appointment-app-steel.vercel.app/",
  },
];

const skills = [
  {
    label: "Languages",
    value: "Java (Core, OOP, DSA) · Python · JavaScript · TypeScript · SQL",
  },
  {
    label: "Backend & Systems",
    value: "Node.js · Express.js · FastAPI · RESTful APIs · WebSockets · BullMQ Job Queues",
  },
  {
    label: "Databases & Caching",
    value: "PostgreSQL · MongoDB (2dsphere geospatial) · Redis · Prisma ORM",
  },
  {
    label: "Frontend & UI",
    value: "React 19 · Next.js 16 (App Router) · Tailwind CSS · Framer Motion · HTML5 / CSS3",
  },
  {
    label: "DevOps & Tooling",
    value: "Docker · Git · GitHub · Linux Environment · Postman · Vercel · Render",
  },
  {
    label: "Core CS Foundations",
    value: "Data Structures & Algorithms · Object-Oriented Design · DBMS · Operating Systems · Networks",
  },
];

export default async function Home() {
  const stats = await getStats();
  const formattedDate = stats.lastUpdated
    ? new Date(stats.lastUpdated).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently";

  return (
    <>
      {/* ─── HERO SECTION ─── */}
      <section id="home" className="hero-section section-wrap">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="status-badge">
              <span className="status-dot-pulse" />
              AVAILABLE FOR SDE INTERNSHIPS
            </span>
          </div>

          <h1 className="hero-title">
            Software Engineer
            <span className="hero-title-secondary">& Backend Architect</span>
          </h1>

          <p className="hero-subtitle">
            Computer Science undergraduate at Parul University.
          </p>
          <p className="hero-description">
            Designing resilient distributed backends, AI applications, and
            high-throughput software architectures with surgical precision.
          </p>

          {/* Minimalist Tech Stack Row */}
          <div className="hero-tech-strip" aria-label="Core technologies">
            <span className="tech-badge" title="Java">
              <JavaTechIcon size={19} />
              <span>Java</span>
            </span>
            <span className="tech-badge" title="Python">
              <PythonTechIcon size={19} />
              <span>Python</span>
            </span>
            <span className="tech-badge" title="TypeScript">
              <TypescriptTechIcon size={19} />
              <span>TypeScript</span>
            </span>
            <span className="tech-badge" title="React">
              <ReactTechIcon size={19} />
              <span>React</span>
            </span>
            <span className="tech-badge" title="Next.js">
              <NextjsTechIcon size={19} />
              <span>Next.js</span>
            </span>
            <span className="tech-badge" title="PostgreSQL">
              <PostgresqlTechIcon size={19} />
              <span>PostgreSQL</span>
            </span>
            <span className="tech-badge" title="Redis">
              <RedisTechIcon size={19} />
              <span>Redis</span>
            </span>
            <span className="tech-badge" title="Docker">
              <DockerTechIcon size={19} />
              <span>Docker</span>
            </span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="action-pill">
              VIEW SELECTED WORK <ArrowRight size={15} className="ml-1" />
            </a>
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="action-link-subtle"
            >
              VIEW RESUME ↗
            </a>
          </div>
        </div>

        <a href="#about" className="hero-scroll-cue" aria-label="Scroll to about section">
          SCROLL TO EXPLORE <ArrowDownRight size={14} />
        </a>
      </section>

      {/* ─── 01: ABOUT SECTION ─── */}
      <section id="about" className="content-section section-wrap">
        <div className="section-meta">
          <p className="section-index">01 / ABOUT</p>
          <h2 className="section-title">
            Curiosity, then
            <br />
            careful execution.
          </h2>
          <p className="section-description">
            Strong foundation in software engineering, low-level system design,
            and systematic algorithmic problem solving.
          </p>
        </div>

        <div className="section-body about-body">
          <p className="lead-text">
            I am a Computer Science undergraduate at Parul University (8.72 / 10 CGPA),
            focused on backend systems, relational data modeling, and practical AI tooling.
          </p>
          <p>
            My engineering philosophy is rooted in foundational computer science:
            I approach problems through clean schema designs, deterministic state handling,
            and strict API contracts. Having solved over{" "}
            <strong>820+ algorithmic problems in Java</strong>, I develop solutions with strong
            time/space efficiency and predictable behavior under load.
          </p>
          <p>
            From engineering peer-to-peer marketplaces with geo-indexing and background job queues
            to building streaming speech translation engines, I love turning complex challenges into
            dependable production software.
          </p>

          <div className="metric-cards-grid">
            <div className="metric-card">
              <span className="metric-label">EDUCATION</span>
              <strong className="metric-value">B.Tech Computer Science</strong>
              <span className="metric-detail">Parul University (2024–Present)</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">ACADEMIC CPI</span>
              <strong className="metric-value">8.72 / 10.0</strong>
              <span className="metric-detail">Consistent top quartile</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">ALGORITHMS</span>
              <strong className="metric-value">820+ Solved</strong>
              <span className="metric-detail">LeetCode · Codeforces · CodeChef</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">RECOGNITION</span>
              <strong className="metric-value">3rd Rank Global</strong>
              <span className="metric-detail">Enginow Coding Contest (Unstop)</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 02: SELECTED WORK ─── */}
      <section id="projects" className="content-section section-wrap projects-block">
        <div className="projects-header">
          <div>
            <p className="section-index">02 / SELECTED WORK</p>
            <h2 className="section-title">Systems & Products.</h2>
          </div>
          <p className="section-description">
            Selected full-stack and backend systems. Every project features live deployments
            and open-source source code repositories.
          </p>
        </div>

        <div className="projects-editorial-grid">
          {projects.map((project) => (
            <article className="project-editorial-card" key={project.number}>
              <a
                className="project-viewport"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live deployment`}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="project-cover"
                />
                <span className="project-idx">{project.number}</span>
                <span className="project-viewport-btn">
                  <ArrowUpRight size={17} />
                </span>
              </a>

              <div className="project-meta">
                <div className="project-header-row">
                  <div>
                    <h3 className="project-name">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                  </div>
                  <div className="project-anchor-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-anchor"
                      aria-label={`${project.title} GitHub repository`}
                      title="GitHub Repository"
                    >
                      <GithubIcon size={17} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-anchor"
                      aria-label={`${project.title} live deployment`}
                      title="Live Deployment"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                </div>

                <p className="project-summary">{project.description}</p>

                <div className="project-tags">
                  {project.stack.map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── 03: TOOLKIT ─── */}
      <section id="skills" className="content-section section-wrap">
        <div className="section-meta">
          <p className="section-index">03 / TOOLKIT</p>
          <h2 className="section-title">
            Technologies &
            <br />
            Competencies.
          </h2>
          <p className="section-description">
            The core languages, frameworks, and system primitives I use to build scalable products.
          </p>
        </div>

        <div className="section-body toolkit-body">
          <div className="toolkit-table">
            {skills.map((skill) => (
              <div className="toolkit-row" key={skill.label}>
                <span className="toolkit-category">{skill.label}</span>
                <p className="toolkit-items">{skill.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 04: PROFILES & LIVE CODING STATS ─── */}
      <section id="profiles" className="content-section section-wrap">
        <div className="section-meta">
          <p className="section-index">04 / PROFILES & METRICS</p>
          <h2 className="section-title">
            Live Coding
            <br />
            Activity.
          </h2>
          <p className="section-description">
            Direct telemetry fetched from public platforms via server APIs. Refreshes periodically
            with ISR caching.
          </p>
          <div className="telemetry-badge">
            <span className="status-dot-pulse" />
            <span>Updated: {formattedDate}</span>
          </div>
        </div>

        <div className="section-body profiles-body">
          <div className="metrics-showcase-panel">
            {/* LeetCode Metric Card */}
            <div className="profile-metric-item">
              <div className="profile-title-bar">
                <span className="profile-platform">
                  <LeetCodeIcon size={16} /> LeetCode
                </span>
                <a
                  href="https://leetcode.com/u/Priyanshuagr2005/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link"
                >
                  @Priyanshuagr2005 <ArrowUpRight size={13} />
                </a>
              </div>
              <div className="profile-hero-stat">
                <span className="stat-large">
                  {stats.leetcode?.solved ?? 827}
                </span>
                <span className="stat-sublabel">Problems Solved</span>
              </div>
              <div className="stats-breakdown-row">
                <div>
                  <span>Easy</span>
                  <strong>{stats.leetcode?.easy ?? 306}</strong>
                </div>
                <div>
                  <span>Medium</span>
                  <strong>{stats.leetcode?.medium ?? 423}</strong>
                </div>
                <div>
                  <span>Hard</span>
                  <strong>{stats.leetcode?.hard ?? 98}</strong>
                </div>
                <div>
                  <span>Contest Rating</span>
                  <strong>{stats.leetcode?.contestRating ?? 1853}</strong>
                </div>
              </div>
            </div>

            {/* Codeforces Metric Card */}
            <div className="profile-metric-item">
              <div className="profile-title-bar">
                <span className="profile-platform">
                  <CodeforcesIcon size={16} /> Codeforces
                </span>
                <a
                  href="https://codeforces.com/profile/priyanshu2005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link"
                >
                  @priyanshu2005 <ArrowUpRight size={13} />
                </a>
              </div>
              <div className="profile-hero-stat">
                <span className="stat-large">
                  {stats.codeforces?.rating ?? 1130}
                </span>
                <span className="stat-sublabel">
                  Current Rating · Max {stats.codeforces?.maxRating ?? 1192}
                </span>
              </div>
              <div className="stats-breakdown-row">
                <div>
                  <span>Rank</span>
                  <strong className="capitalize">{stats.codeforces?.rank ?? "Newbie"}</strong>
                </div>
                <div>
                  <span>Division</span>
                  <strong>Div. 2 / Div. 3</strong>
                </div>
                <div>
                  <span>Platform</span>
                  <strong>Competitive Programming</strong>
                </div>
              </div>
            </div>

            {/* GitHub Metric Card */}
            <div className="profile-metric-item">
              <div className="profile-title-bar">
                <span className="profile-platform">
                  <GithubIcon size={16} /> GitHub
                </span>
                <a
                  href="https://github.com/priyanshuraj20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link"
                >
                  @priyanshuraj20 <ArrowUpRight size={13} />
                </a>
              </div>
              <div className="profile-hero-stat">
                <span className="stat-large">
                  {stats.github?.publicRepos ?? 39}
                </span>
                <span className="stat-sublabel">Public Repositories</span>
              </div>
              <div className="stats-breakdown-row">
                <div>
                  <span>Primary Stacks</span>
                  <strong>TypeScript · Java · Python</strong>
                </div>
                <div>
                  <span>Followers</span>
                  <strong>{stats.github?.followers ?? 1}</strong>
                </div>
                <div>
                  <span>Repositories</span>
                  <strong>Open Source</strong>
                </div>
              </div>
            </div>

            {/* CodeChef Card */}
            <div className="profile-metric-item">
              <div className="profile-title-bar">
                <span className="profile-platform">
                  <CodeChefIcon size={16} /> CodeChef
                </span>
                <a
                  href="https://www.codechef.com/users/steam_steel_61"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link"
                >
                  @steam_steel_61 <ArrowUpRight size={13} />
                </a>
              </div>
              <div className="profile-hero-stat">
                <span className="stat-large">
                  {stats.codechef?.rating ?? 1575}
                </span>
                <span className="stat-sublabel">
                  Current Rating · {stats.codechef?.stars ?? "2★"} ({stats.codechef?.division ?? "Div 3"})
                </span>
              </div>
              <div className="stats-breakdown-row">
                <div>
                  <span>Global Rank</span>
                  <strong>{stats.codechef?.globalRank ? stats.codechef.globalRank.toLocaleString() : "17,679"}</strong>
                </div>
                <div>
                  <span>Country Rank</span>
                  <strong>{stats.codechef?.countryRank ? stats.codechef.countryRank.toLocaleString() : "16,588"}</strong>
                </div>
                <div>
                  <span>Division</span>
                  <strong>{stats.codechef?.division ?? "Div 3"}</strong>
                </div>
                <div>
                  <span>Rating Badge</span>
                  <strong>{stats.codechef?.stars ?? "2★"} · Bronze</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 05: CONTACT SECTION ─── */}
      <section id="contact" className="content-section section-wrap contact-block">
        <div className="section-meta">
          <p className="section-index">05 / CONTACT</p>
          <h2 className="section-title">
            Let’s build
            <br />
            something resilient.
          </h2>
          <p className="section-description">
            Available for Software Engineering internships, backend development roles,
            or discussions on distributed systems.
          </p>

          <div className="contact-methods">
            <a
              href="mailto:itzpriyanshudev@gmail.com"
              className="contact-channel"
            >
              <Mail size={16} />
              <span>itzpriyanshudev@gmail.com</span>
            </a>
            <a
              href="https://linkedin.com/in/priyanshu-raj-8b4140308"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <LinkedinIcon size={16} />
              <span>linkedin.com/in/priyanshu-raj-8b4140308</span>
            </a>
            <a
              href="https://github.com/priyanshuraj20"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <GithubIcon size={16} />
              <span>github.com/priyanshuraj20</span>
            </a>
          </div>
        </div>

        <div className="section-body contact-form-wrapper">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
