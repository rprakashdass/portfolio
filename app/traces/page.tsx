import type { Metadata } from "next";
import Link from "next/link";
import { getTraces } from "@/lib/content";

export const metadata: Metadata = {
  title: "Traces",
  description:
    "Articles that follow a system to the bottom — diagram-first walkthroughs of Kubernetes, Linux, and networking internals.",
};

export default function TracesPage() {
  const traces = getTraces();

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">
        Traces
      </h1>
      <p className="mt-4 leading-relaxed text-muted">
        A trace follows a system to the bottom: one question, one diagram, and
        the path between them. Each ends with what I still don&apos;t know.
      </p>

      <ul className="mt-12 space-y-10">
        {traces.map((trace) => (
          <li key={trace.slug}>
            <Link href={`/traces/${trace.slug}`} className="group block">
              <p className="font-mono text-xs text-muted">{trace.date}</p>
              <h2 className="mt-2 font-mono text-lg font-semibold group-hover:text-signal">
                {trace.question}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {trace.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
