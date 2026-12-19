"use client";

import Image from "next/image";
import { Typewriter } from "react-simple-typewriter";
export default function Hero() {
  return (
    <section
      id="home"
      className="
        flex min-h-screen items-center
        px-6 pt-28 pb-16
        sm:px-8
        lg:px-12
      "
    >
      <div
        className="
          mx-auto grid w-full max-w-6xl
          grid-cols-1
          items-center
          gap-12
          lg:grid-cols-2
          lg:gap-20
        "
      >
        {/* ================= LEFT ================= */}

        <div className="text-center lg:text-left">

          {/* Intro */}
          <p
            className="
              mb-4
              text-sm font-semibold uppercase
              tracking-[0.25em]
              text-blue-600
              dark:text-blue-400
            "
          >
            Hello, I'm
          </p>

          {/* Name */}
          <h1
            className="
              text-5xl font-bold tracking-tight
              text-slate-900
              sm:text-6xl
              lg:text-7xl
              dark:text-white
            "
          >
            Aniket
            <br className="hidden sm:block" />
            <span className="text-blue-600 dark:text-blue-400">
              {" "}Kambale
            </span>
          </h1>
          

          {/* Designation */}
          <div
            className="
              mt-6
              min-h-[40px]
              text-2xl font-semibold
              text-slate-700
              sm:text-3xl
              dark:text-slate-200
            "
          >
            <span>I am a </span>

            <span className="text-blue-600 dark:text-blue-400">
              <Typewriter
                words={[
                  "Software Developer",
                  "React Developer",
                  "Full Stack Developer",
                  "MERN Stack Developer",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1800}
              />
            </span>
          </div>

          {/* Description */}
          <p
            className="
              mx-auto mt-6 max-w-xl
              text-base leading-7
              text-slate-600
              sm:text-lg
              lg:mx-0
              dark:text-slate-400
            "
          >
            I build modern and scalable web applications
            using React.js, Next.js, Node.js and the MERN
            stack, with a focus on clean architecture and
            great user experiences.
          </p>

          {/* Buttons */}
          <div
            className="
              mt-8
              flex flex-col
              items-center
              gap-4
              sm:flex-row
              sm:justify-center
              lg:justify-start
            "
          >
            <a
              href="#projects"
              className="
                w-full rounded-xl
                bg-blue-600
                px-6 py-3
                text-center
                text-sm font-semibold
                text-white
                shadow-lg shadow-blue-600/20
                transition
                hover:bg-blue-700
                sm:w-auto
                dark:bg-blue-500
                dark:hover:bg-blue-400
              "
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="
                w-full rounded-xl
                border border-slate-300
                bg-white/70
                px-6 py-3
                text-center
                text-sm font-semibold
                text-slate-800
                backdrop-blur
                transition
                hover:border-blue-500
                hover:text-blue-600
                sm:w-auto

                dark:border-slate-700
                dark:bg-slate-900/60
                dark:text-slate-200
                dark:hover:border-blue-400
                dark:hover:text-blue-400
              "
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* ================= RIGHT ================= */}

        <div className="flex justify-center lg:justify-end">

          <div className="relative">

            {/* Blue glow */}
            <div
              className="
                absolute
                -inset-6
                rounded-full
                bg-blue-500/20
                blur-3xl
                dark:bg-blue-500/15
              "
            />

            {/* Image container */}
<div
  className="
    relative
    h-72 w-72
    overflow-hidden
    rounded-[2rem]
    border border-white/80
    bg-white/70
    shadow-2xl
    shadow-blue-200/50
    backdrop-blur-xl
    sm:h-80 sm:w-80
    lg:h-[420px] lg:w-[360px]
    dark:border-slate-700/80
    dark:bg-slate-900/70
    dark:shadow-blue-950/40
  "
>
  <Image
   src="/portfolio.jpg"
    alt="Aniket Kambale"
    fill
    priority
    className="object-cover object-[center_25%]"
    sizes="
      (max-width: 640px) 288px,
      (max-width: 1024px) 320px,
      360px
    "
  />
</div>


            {/* Small floating badge */}
            <div
              className="
                absolute
                -bottom-4 -left-4
                rounded-xl
                border
                border-white/80
                bg-white/90
                px-4 py-3
                shadow-lg
                backdrop-blur-xl

                dark:border-slate-700
                dark:bg-slate-900/90
              "
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Currently working with
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                React & Next.js
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}