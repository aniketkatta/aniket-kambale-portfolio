"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderKanban,
  Sparkles,
} from "lucide-react";
import { GitHub } from "../public/icons/index";

type Project = {
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
};

const projects: Project[] = [
  {
    title: "BugPilot AI",
    subtitle: "Intelligent Bug Tracking & Triage Platform",
    badge: "AI Powered",
    description:
      "A modern bug-tracking platform built for structured defect reporting, workflow transitions, and AI-assisted triage so teams can diagnose and resolve issues faster.",
    image: "/bugpilotai.jpg",
    imageAlt: "BugPilot AI intelligent bug triage dashboard preview",
    featured: true,
    highlights: [
        "Developed a role-based bug management system for reporting, tracking, and managing defects across multiple projects.",
  "Integrated Google Gemini API to analyze bug reports, identify potential root causes, extract technical skills, and estimate resolution effort.",
  "Built an intelligent developer recommendation engine using skill matching, specialization, experience, and workload scoring.",
  "Implemented role-based workflows and assignment approvals to streamline collaboration between QA engineers, team leads, and developers.",
      "AI-assisted bug analysis workflow with one-click Analyze with AI triage support.",
      "Clear lifecycle management with severity/type badges and guided status transitions.",
      "Structured bug details covering steps to reproduce, expected vs. actual results, environment metadata, and reporter/assignee tracking.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
      "AI Integration",
    ],
    githubUrl: "https://github.com/aniketkatta/bugpilotAi",
  },
  {
    title: "HireDiary",
    subtitle: "HireDiary — Full-Stack Job Application Tracker",
    badge: "Full Stack",
    description:
      "A full-stack job tracking web application that helps job seekers organize applications, filter opportunities, and monitor hiring progress from one dashboard.",
    image: "/hirediary.jpg",
    imageAlt: "HireDiary job application tracker dashboard preview",
    featured: false,
    highlights: [
      "Built HireDiary, a job application tracker that helps users organize job applications, keep track of interview updates, and manage their job search in one place.",
      "Integrated Nodemailer to handle email verification and send automated emails during user registration.",
      "Implemented secure login and authentication using hashed passwords and JWT access and refresh tokens to manage user sessions.",
      "Developed REST APIs to add, update, delete, search, and filter job applications, making it easier for users to manage their application history.",
      "Complete CRUD workflow to add, edit, delete, and manage job applications with role, company, location, type, and status.",
      "Multi-filter search dashboard supporting keyword search, status and job-type filters, sorting, and instant reset.",
      "Dedicated Stats and Profile sections with a clean responsive interface and light/dark theme toggle.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
    ],
    githubUrl: "https://github.com/aniketkatta/hirediary",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-400">
            <FolderKanban className="h-4 w-4" />
            Featured Work
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            My{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
            A showcase of full-stack and AI-driven applications I&apos;ve built
            to solve real-world workflows with clean interfaces.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`group relative overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                project.featured
                  ? "border-blue-200 bg-white shadow-xl shadow-blue-500/10 dark:border-blue-400/20 dark:bg-slate-900/80"
                  : "border-slate-200/80 bg-white/80 shadow-lg shadow-slate-900/5 hover:border-blue-200 hover:shadow-blue-500/10 dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-blue-400/20"
              }`}
            >
              {/* Top Accent */}
              <div
                className={`h-1 w-full ${
                  project.featured
                    ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400"
                    : "bg-slate-200 dark:bg-white/10"
                }`}
              />

              <div className="p-5 sm:p-7">
                {/* Top Row: Project Image | Project Details */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-8">
                  {/* Project Image */}
                  <div className="md:col-span-5">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-md dark:border-white/10 dark:bg-slate-950">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="md:col-span-7">
                    {/* Badge */}
                    <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      {project.badge}
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-blue-600 sm:text-base dark:text-blue-400">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-6 h-px bg-slate-200 dark:bg-white/10" />

                {/* Highlights */}
                <div>
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Highlights
                  </h4>

                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-5 text-slate-500 dark:text-slate-400 "
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500 dark:text-blue-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-6">
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* GitHub */}
                <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-white/10">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 sm:w-auto dark:bg-blue-500 dark:hover:bg-blue-400"
                  >
                    <Image
                      src={GitHub}
                      alt="GitHub"
                      width={18}
                      height={18}
                      className="object-contain brightness-0 invert"
                    />
                    View on GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
