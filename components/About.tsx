"use client";

import {
  Code2,
  Coffee,
  Database,
  Monitor,
  Mouse,
  Server,
  Sparkles,
} from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400">
            About Me
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            A little about me & my work
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600 dark:bg-blue-400" />
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* LEFT - Information */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-600 dark:bg-blue-400" />

              <span className="text-sm font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Who I Am
              </span>
            </div>

            <h3 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl">
              Building web experiences
              <span className="text-blue-600 dark:text-blue-400">
                {" "}
                with code.
              </span>
            </h3>

            <div className="mt-6 space-y-5 text-base leading-7 text-slate-600 dark:text-slate-300">
              <p>
                Hi, I'm{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Aniket Kambale
                </span>
                , a Software Developer with 2.5+ years of experience building
                modern web applications.
              </p>

              <p>
                I primarily work with{" "}
                <span className="font-medium text-blue-600 dark:text-blue-400">
                  React.js, Next.js, Node.js, Express.js and MongoDB
                </span>
                , with experience across frontend development, API
                integration, reusable components and application workflows.
              </p>

              <p>
                I enjoy turning business requirements into clean,
                maintainable applications while continuously learning modern
                technologies and development practices.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              <StatCard value="2.5+" label="Years Experience" />
              <StatCard value="React" label="Primary Stack" />
              <StatCard value="MERN" label="Full Stack" />
              <StatCard value="Next.js" label="Current Focus" />
            </div>
          </div>

          {/* RIGHT - Developer Desk */}
          <div className="relative flex min-h-[420px] items-center justify-center">
            {/* Background Glow */}
            <div className="absolute h-72 w-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15" />

            {/* Monitor */}
            <div className="relative z-10 w-full max-w-[440px]">
              <div className="rounded-2xl border border-slate-300/80 bg-slate-100 p-3 shadow-2xl shadow-blue-200/30 dark:border-slate-700 dark:bg-slate-800 dark:shadow-blue-950/40">
                {/* Screen */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-5 shadow-inner">
                  {/* Window dots */}
                  <div className="mb-5 flex gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  </div>

                  {/* Fake Code */}
                  <div className="space-y-3 font-mono text-xs sm:text-sm">
                    <div>
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-blue-300">developer</span>{" "}
                      <span className="text-white">=</span>{" "}
                      <span className="text-yellow-300">{"{"}</span>
                    </div>

                    <div className="pl-4">
                      <span className="text-slate-400">name:</span>{" "}
                      <span className="text-green-300">
                        "Aniket Kambale"
                      </span>
                      ,
                    </div>

                    <div className="pl-4">
                      <span className="text-slate-400">role:</span>{" "}
                      <span className="text-green-300">
                        "Software Developer"
                      </span>
                      ,
                    </div>

                    <div className="pl-4">
                      <span className="text-slate-400">stack:</span>{" "}
                      <span className="text-green-300">
                        "React + MERN"
                      </span>
                    </div>

                    <div>
                      <span className="text-yellow-300">{"}"}</span>
                    </div>

                    <div className="pt-3">
                      <span className="text-purple-400">build</span>
                      <span className="text-white">();</span>
                      <span className="ml-1 animate-pulse text-blue-400">
                        |
                      </span>
                    </div>
                  </div>
                </div>

                {/* Monitor Stand */}
                <div className="mx-auto h-8 w-20 bg-slate-300 dark:bg-slate-700" />

                <div className="mx-auto h-2 w-36 rounded-full bg-slate-400 dark:bg-slate-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  );
}

function StatCard({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100/40 dark:border-slate-700/80 dark:bg-slate-900/60 dark:hover:shadow-blue-950/30">
      <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
        {value}
      </div>

      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {label}
      </div>
    </div>
  );
}