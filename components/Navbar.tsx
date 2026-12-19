"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 z-50 bg-transparent backdrop-blur-md">
      <div
        className="
           flex max-w-full items-center justify-between
          border border-slate-200
          bg-white/90
          px-5 py-3
          shadow-lg shadow-slate-200/50
          backdrop-blur-xl

          dark:border-slate-800
          dark:bg-[#0d1424]/90
          dark:shadow-black/20
        "
      >
        {/* Logo */}

        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          Aniket<span className="text-blue-600 dark:text-blue-400">.</span>
        </Link>

        {/* Navigation */}

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="
                text-sm font-medium
                text-slate-600
                transition-colors
                hover:text-blue-600

                dark:text-slate-300
                dark:hover:text-blue-400
              "
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right side */}

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="
              rounded-xl
              bg-blue-600
              px-4 py-2
              text-sm font-medium
              text-white
              transition
              hover:bg-blue-700
              dark:bg-blue-500
              dark:hover:bg-blue-400
            "
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}