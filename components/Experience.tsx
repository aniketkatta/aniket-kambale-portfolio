"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Code2,
  Layers3,
  MapPin,
  Radio,
  Sparkles,
} from "lucide-react";

const experiences = [
  {
    current: true,
    role: "Software Developer",
    company: "Senwell Solutions",
    period: "Dec 2025 — Present",
    location: "Pune, India",
    description:
      "Working on modern web applications using React.js, Next.js and TypeScript, contributing to enterprise EdTech and AI-driven procurement platforms.",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "GraphQL",
    ],
    highlights: [
      {
        icon: Sparkles,
        title: "AI-Driven Procurement",
        description:
          "Contributing to Procurmate, an AI-driven procurement platform built with Next.js and TypeScript, including workflow interfaces and API integration.",
      },
      {
        icon: Layers3,
        title: "Micro Frontend",
        description:
          "Worked on an enterprise EdTech platform using React.js, Node.js and Webpack Module Federation for modular frontend development.",
      },
      {
        icon: Radio,
        title: "Application Telemetry",
        description:
          "Worked on telemetry integration to capture user interactions, feature usage, application performance and exceptions.",
      },
    ],
  },
  {
    current: false,
    role: "Full Stack Developer",
    company: "NeoWesolutize Technology",
    period: "Apr 2024 — Dec 2025",
    location: "Pune, India",
    description:
      "Developed and maintained web applications using the MERN stack, working across CRM, ERP and E-commerce platforms.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
    ],
    highlights: [
      {
        icon: Code2,
        title: "MERN Applications",
        description:
          "Developed features for CRM, ERP and E-commerce applications using React.js, Node.js, Express.js and MongoDB.",
      },
      {
        icon: BriefcaseBusiness,
        title: "Backend Development",
        description:
          "Built REST APIs, implemented request validation and centralized error handling, and worked with authentication and authorization workflows.",
      },
      {
        icon: CheckCircle2,
        title: "Frontend Performance",
        description:
          "Improved application performance using Redux Toolkit, code splitting, lazy loading and reusable React components.",
      },
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden  px-4 py-8  sm:px-6 lg:px-8"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-400">
            <BriefcaseBusiness className="h-4 w-4" />
            Professional Journey
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            My{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
            Building modern web applications and solving real-world business
            problems through technology.
          </p>
        </div>

        {/* Experience List */}
        <div className="space-y-6">
          {experiences.map((experience) => (
            <article
              key={`${experience.company}-${experience.period}`}
              className={`group relative overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                experience.current
                  ? "border-blue-200 bg-white shadow-xl shadow-blue-500/10 dark:border-blue-400/20 dark:bg-slate-900/80"
                  : "border-slate-200/80 bg-white/80 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/60"
              }`}
            >
              {/* Top Accent */}
              <div
                className={`h-1 w-full ${
                  experience.current
                    ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400"
                    : "bg-slate-200 dark:bg-white/10"
                }`}
              />

              <div className="p-6 sm:p-7">
                {/* Header */}
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div>
                    {experience.current && (
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                        CURRENT ROLE
                      </div>
                    )}

                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {experience.role}
                    </h3>

                    <p className="mt-1 text-base font-semibold text-blue-600 dark:text-blue-400">
                      {experience.company}
                    </p>
                  </div>

                  {/* Meta */}
                  <div className="flex shrink-0 flex-col gap-2 text-sm text-slate-500 md:items-end dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-blue-500" />
                      {experience.period}
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-500" />
                      {experience.location}
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-6 h-px bg-slate-200 dark:bg-white/10" />

                {/* Description */}
                <p className="max-w-4xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {experience.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <div className="mt-7 grid gap-4 md:grid-cols-3">
                  {experience.highlights.map((highlight) => {
                    const Icon = highlight.icon;

                    return (
                      <div
                        key={highlight.title}
                        className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-blue-400/20 dark:hover:bg-blue-500/5"
                      >
                        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                          <Icon className="h-4 w-4" />
                        </div>

                        <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {highlight.title}
                        </h4>

                        <p className="mt-1.5 text-xs leading-5 text-slate-500 sm:text-sm dark:text-slate-400">
                          {highlight.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

