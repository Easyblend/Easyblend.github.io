import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionLabel } from "./About";

interface Job {
  role: string;
  company: string;
  url?: string;
  location: string;
  period: string;
  current?: boolean;
  blurb: string;
  bullets: string[];
  stack: string[];
}

const experience: Job[] = [
  {
    role: "Software Engineer — Quality & Platform",
    company: "Shift Technology",
    url: "https://www.shift-technology.com",
    location: "Paris, France",
    period: "Mar 2025 — Present",
    current: true,
    blurb:
      "Engineering quality and platform reliability for an AI-powered fraud-detection SaaS used by leading global insurers.",
    bullets: [
      "Built a PowerShell/MCP AI agent that automates QA release preparation by fetching feature sets, creating Jira filters, and generating version logs — reducing preparation time by about 2–3 days per release.",
      "Designed and executed load tests for enterprise insurance platforms, scaling workloads from 100 to 1,000 concurrent virtual users. Analysed Datadog telemetry and Azure container metrics to identify backend bottlenecks and provide actionable recommendations for performance optimisation.",
      "Established QA ownership of automated integration testing across 8+ C#/.NET microservices, raising coverage from 60% to 90% and freeing developer capacity for core feature delivery.",
      "Integrated 50+ Postman API tests into CI/CD via Newman, cutting regression execution time from 4 hours to 45 minutes while reducing manual validation effort.",
      "Provisioned virtual machines for on-premises performance testing in controlled environments, meeting strict GDPR requirements without sacrificing test fidelity.",
    ],
    stack: ["Performance Testing: Apache JMeter, Gatling, OctoPerf, k6",
      "Backend: .NET (C#), Java, Python",
      "Frontend: TypeScript, React, Next.js, Tailwind CSS",
      "Observability: Grafana",
      "Infrastructure: Azure, Docker",
      "CI/CD: Jenkins, GitHub Actions"],
  },
  {
    role: "Frontend Software Engineer — Intern & Freelance",
    company: "STATION F · Kanop",
    url: "https://kanop.io",
    location: "Paris, France",
    period: "Mar 2024 — Feb 2025",
    blurb:
      "Owned end-to-end frontend delivery for Kanop's climate-tech web platform, partnering with Product, Design and a senior backend engineer.",
    bullets: [
      "Built 20+ reusable React components, reducing duplicated UI code by 40%.",
      "Implemented RTK Query client-side caching across 10+ core dashboards, eliminating 60% of redundant REST API calls and lowering page transition times by 350 ms.",
      "Migrated 30+ legacy npm dependencies to stable releases, resolving critical security vulnerabilities and type mismatches while streamlining CI builds.",
    ],
    stack: [
      "Frontend: React, TypeScript, Next.js, Tailwind CSS",
      "State/Data: React Query",
      "Testing: Jest, React Testing Library",
      "Styling: Tailwind CSS"
    ]
  },
  {
    role: "Founder & Engineer",
    company: "CrowdTest.dev",
    url: "https://crowdtest.dev",
    location: "Side project",
    period: "2025 — Present",
    blurb:
      "A live SaaS that connects devs with real human testers for pre-launch bug-hunting — structured reports, triage workflow, screenshots, email digests.",
    bullets: [
      "Built and launched a crowdsourced testing SaaS serving 200+ registered users, combining automated web crawling with crowdsourced bug lifecycle management.",
      "Engineered a Playwright crawler that scans 100+ pages per application to detect broken links, UI defects, and content issues before human review.",
      "Architected an asynchronous RabbitMQ queue and Spring Boot microservice for background project processing, automated reminders, and transactional email notifications.",
      "Implemented automated bug tracking, inactive-project pruning, structured audit logging, and background worker jobs.",
      "Containerized microservices with Docker and deployed to cloud infrastructure using Vercel, with Sentry monitoring.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Prisma", "PostgreSQL", "Supabase", "Cloudinary", "Brevo", "Vercel"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-40 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Experience</SectionLabel>

        <h2 className="mt-8 serif text-[clamp(40px,7.5vw,108px)] leading-[0.95] text-fg max-w-5xl">
          Where I've been{" "}
          <span className="serif-it text-fg-mute">shipping</span>
          <span className="text-accent">.</span>
        </h2>

        <ol className="mt-16 relative pl-8">
          <span className="tl-line" aria-hidden />
          {experience.map((job, i) => (
            <motion.li
              key={job.role + job.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className="relative pb-16 last:pb-0"
            >
              <span
                className={`tl-dot ${job.current ? "is-current" : ""}`}
                aria-hidden
              />

              <div className="mono text-[11px] uppercase tracking-widest text-fg-mute">
                {job.period}
                {job.current && (
                  <span className="ml-2 text-accent">· Currently</span>
                )}
              </div>

              <h3 className="mt-3 serif text-[clamp(28px,3.5vw,42px)] leading-tight text-fg">
                {job.role}
              </h3>

              <p className="mt-2 text-fg-mute">
                {job.url ? (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ulink text-fg inline-flex items-center gap-1"
                  >
                    {job.company} <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="text-fg">{job.company}</span>
                )}
                <span> · {job.location}</span>
              </p>

              <p className="mt-6 max-w-3xl text-fg text-lg leading-relaxed">
                {job.blurb}
              </p>

              <ul className="mt-6 space-y-2.5 max-w-3xl text-fg-mute">
                {job.bullets.map((b) => (
                  <li key={b} className="grid grid-cols-[auto_1fr] gap-3">
                    <span className="text-accent mt-2 select-none">—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {job.stack.map((s) => (
                  <span
                    key={s}
                    className="mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border border-bg-line text-fg-mute"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
