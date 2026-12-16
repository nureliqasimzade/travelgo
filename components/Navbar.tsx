"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { title: "Home", href: "/" },
  { title: "Destinations", href: "/destinations" },
  { title: "Favorites", href: "/favorites" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-surface/90 backdrop-blur dark:border-slate-700 dark:bg-dark/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-2xl font-bold text-primary">
          ✈️ TravelGo
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href + "/"));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 transition ${
                  isActive
                    ? "bg-primary text-white"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {link.title}
              </Link>
            );
          })}

          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg px-3 py-2 text-2xl hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-1 border-t border-slate-200 px-4 py-3 md:hidden dark:border-slate-700">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`rounded-lg px-4 py-3 ${
                pathname === link.href
                  ? "bg-primary text-white"
                  : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
