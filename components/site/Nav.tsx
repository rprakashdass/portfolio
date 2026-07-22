"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="mx-auto flex w-full max-w-bleed items-center justify-between px-6 py-8">
      <Link
        href="/"
        className="font-mono text-sm font-semibold tracking-tight text-ink"
      >
        prakashdass
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
        {nav.map((item) => {
          const active = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-2 py-1 font-mono text-sm transition-colors sm:px-3 ${
                active ? "text-signal" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <ThemeToggle />
      </nav>
    </header>
  );
}
