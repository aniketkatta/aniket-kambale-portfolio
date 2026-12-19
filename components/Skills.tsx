"use client";

import Image, { StaticImageData } from "next/image";

import {
  CSS,
  Docker,
  Express,
  GitHub,
  GitLab,
  GraphQL,
  HTML,
  JavaScript,
  MaterialUI,
  MongoDB,
  MySQL,
  NextJS,
  NodeJS,
  Postman,
  React,
  Redis,
  Redux,
  Sass,
  TailwindCSS,
  TypeScript,
} from "../public/icons/index";

import { Sparkles } from "lucide-react";

type Skill = {
  name: string;
  icon: StaticImageData;
  size: "small" | "medium" | "large";
};

const skills: Skill[] = [
  { name: "JavaScript", icon: JavaScript, size: "large" },
  { name: "TypeScript", icon: TypeScript, size: "large" },
  { name: "React.js", icon: React, size: "large" },
  { name: "Next.js", icon: NextJS, size: "large" },
  { name: "Node.js", icon: NodeJS, size: "large" },
  { name: "Express.js", icon: Express, size: "medium" },
  { name: "MongoDB", icon: MongoDB, size: "medium" },
  { name: "MySQL", icon: MySQL, size: "medium" },
  { name: "Redis", icon: Redis, size: "small" },
  { name: "REST APIs", icon: Express, size: "medium" },
  { name: "GraphQL", icon: GraphQL, size: "medium" },
  { name: "Redux Toolkit", icon: Redux, size: "medium" },
  { name: "Tailwind CSS", icon: TailwindCSS, size: "medium" },
  { name: "MUI", icon: MaterialUI, size: "medium" },
  { name: "SASS", icon: Sass, size: "small" },
  { name: "HTML5", icon: HTML, size: "small" },
  { name: "CSS3", icon: CSS, size: "small" },
  { name: "GitHub", icon: GitHub, size: "medium" },
  { name: "GitLab", icon: GitLab, size: "small" },
  { name: "Docker", icon: Docker, size: "medium" },
  { name: "Postman", icon: Postman, size: "small" },

];

const sizeStyles = {
  small: {
    card: "px-4 py-3",
    iconBox: "h-9 w-9",
    icon: 16,
    text: "text-sm",
  },

  medium: {
    card: "px-5 py-4",
    iconBox: "h-11 w-11",
    icon: 20,
    text: "text-sm md:text-base",
  },

  large: {
    card: "px-6 py-5",
    iconBox: "h-13 w-13",
    icon: 24,
    text: "text-base md:text-lg",
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-12 md:px-10 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="pointer-events-none absolute -left-32 top-1/2 h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400">
            <span>My Tech Stack</span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">
            Technologies I{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Work With
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400">
            A collection of technologies and tools I use to build modern,
            scalable and maintainable web applications.
          </p>
        </div>

        {/* Skills */}
        <div className="relative mx-auto max-w-6xl">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />

          <div className="relative flex flex-wrap items-center justify-center gap-3 md:gap-4 lg:gap-5">
            {skills.map((skill, index) => {
              const styles = sizeStyles[skill.size];

              return (
                <div
                  key={skill.name}
                  className="skill-float"
                  style={{
                    animationDelay: `${(index % 7) * 0.3}s`,
                  }}
                >
                  <div
                    className={`
                      group relative flex flex-col justify-center h-28 w-28 items-center gap-3
                      ${styles.card}
                      rounded-2xl
                      border border-slate-200/80
                      bg-white/80
                      shadow-sm
                      backdrop-blur-xl
                      transition-all duration-300
                      hover:-translate-y-2
                      hover:scale-[1.03]
                      hover:border-blue-400/50
                      hover:bg-white
                      hover:shadow-xl
                      hover:shadow-blue-500/10
                      dark:border-white/10
                      dark:bg-slate-900/70
                      dark:hover:border-blue-400/40
                      dark:hover:bg-slate-900
                    `}
                  >
                    {/* Hover glow */}
                    <div className="pointer-events-none absolute inset-0 rounded-2xl bg-blue-500/0 transition-all duration-300 group-hover:bg-blue-500/5" />

                    {/* Icon */}
                    <div
                      className={`
                        relative flex shrink-0 items-center justify-center
                        ${styles.iconBox}
                        rounded-xl
                        bg-slate-100
                        transition-all duration-300
                        group-hover:scale-110
                        group-hover:bg-blue-50
                        dark:bg-white/10
                        dark:group-hover:bg-blue-500/10
                      `}
                    >
                      <Image
                        src={skill.icon}
                        alt={skill.name}
                        width={styles.icon}
                        height={styles.icon}
                        className="object-contain h-8 w-8"
                      />
                    </div>
                      <span className="text-center text-sm font-medium text-slate-700 dark:text-slate-200">
    {skill.name}
  </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      <style jsx>{`
        .skill-float {
          animation: floating 5s ease-in-out infinite;
        }

        @keyframes floating {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-6px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .skill-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}