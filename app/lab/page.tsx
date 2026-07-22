import type { Metadata } from "next";
import Link from "next/link";
import { getLabEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Projects, home-lab experiments, and open source — the places where things break so I can trace why.",
};

export default function LabPage() {
  const entries = getLabEntries();

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">Lab</h1>
      <p className="mt-4 leading-relaxed text-muted">
        Where things break so I can trace why. Every entry says what I built,
        why, and — most importantly — what broke.
      </p>

      {entries.length === 0 ? (
        <p className="mt-12 font-mono text-sm text-muted">
          $ nothing published yet — the first lab write-up is being traced.
        </p>
      ) : (
        <ul className="mt-12 space-y-10">
          {entries.map((entry) => (
            <li key={entry.slug}>
              <Link href={`/lab/${entry.slug}`} className="group block">
                <p className="font-mono text-xs text-muted">{entry.date}</p>
                <h2 className="mt-2 font-mono text-lg font-semibold group-hover:text-signal">
                  {entry.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {entry.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
