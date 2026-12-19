"use client";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  Phone,
} from "lucide-react";
import Image from "next/image";
import {
    GitHub,
    LinkedIn,
} from "../public/icons/index";
const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "aniketkambale2032002@gmail.com",
    href: "mailto:aniketkambale2032002@gmail.com",
  },
   {
    icon: Phone,
    label: "Mobile",
    value: "+91 9021647824",
    href: "tel:+919021647824",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, India",
    href: "#",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden  px-4 py-10  sm:px-6 lg:px-8"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-400">
            <Send className="h-4 w-4" />
            Get In Touch
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Great
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
            I&apos;m open to new opportunities, interesting projects, and
            conversations about modern web development.
          </p>
        </div>

        {/* Main contact card */}
        <div className="relative w-full min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-blue-500/5 p-4 sm:p-6 lg:p-8">
          {/* Decorative gradient */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative grid w-full min-w-0 grid-cols-1 gap-6 md:gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            {/* Left */}
            <div className="w-full">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
                <Mail className="h-6 w-6" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Have a project or opportunity?
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-400">
                Whether you&apos;re looking for a React Developer, Full Stack
                Developer, or someone to help build a modern web application,
                feel free to reach out.
              </p>

              <a
                href="mailto:your.email@example.com"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Send Me an Email
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Right */}
            <div className="grid gap-3 w-full min-w-0">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group w-full min-w-0 flex sm:flex-row flex-col items-start sm:items-center gap-2 sm:gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md hover:shadow-blue-500/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-blue-400/20"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs  font-medium uppercase tracking-wide text-slate-400">
                        {item.label}
                      </p>

                      <p className="mt-0.5 w-full break-word text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {item.value}
                      </p>
                    </div>

                    {item.label === "Email" && (
                      <ArrowUpRight className="ml-auto h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-500" />
                    )}
                  </a>
                );
              })}

              {/* Social links */}
             <div className="grid sm:grid-cols-2 grid-cols-1 gap-2 sm:gap-3">
  <a
    href="https://github.com/aniketkatta"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-blue-400/20 dark:hover:text-blue-400"
  >
    <Image
      src={GitHub}
      alt="GitHub"
      width={20}
      height={20}
      className="object-contain"
    />

    GitHub

    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
  </a>

  <a
    href="https://www.linkedin.com/in/aniket-kamble-5b8498226/"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-blue-400/20 dark:hover:text-blue-400"
  >
    <Image
      src={LinkedIn}
      alt="LinkedIn"
      width={20}
      height={20}
      className="object-contain"
    />

    LinkedIn

    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
  </a>
</div>
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Open to new opportunities
        </div>
      </div>
    </section>
  );
}

