import type { Metadata } from "next";
import Link from "next/link";
import { getPage, getTraces } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Prakash Dass — platform engineer. Current role, experience, education, selected work, and résumé in one place.",
};

type Job = { role: string; org: string; period: string; note: string };
type WorkData = {
  current?: { role: string; period: string; detail: string };
  stack?: string[];
  history?: Job[];
  education?: string;
};

export default function WorkPage() {
  const page = getPage("work");
  const data = (page?.data ?? {}) as WorkData;
  const traces = getTraces().slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">Work</h1>
      <p className="mt-4 leading-relaxed text-muted">
        Everything a recruiter or hiring manager needs, on one page. For how I
        actually think, see{" "}
        <Link href="/traces" className="text-signal underline underline-offset-4">
          Traces
        </Link>
        .
      </p>

      {data.current && (
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            Currently
          </h2>
          <p className="mt-3 leading-relaxed">
            <strong>{data.current.role}</strong> ({data.current.period}).{" "}
            {data.current.detail}
          </p>
        </section>
      )}

      {data.stack && data.stack.length > 0 && (
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            Stack
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {data.stack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-hairline px-2.5 py-1 font-mono text-xs text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.history && data.history.length > 0 && (
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            Community &amp; leadership
          </h2>
          <ul className="mt-3 space-y-6">
            {data.history.map((job) => (
              <li key={`${job.org}-${job.role}`}>
                <p className="font-medium">
                  {job.role} — {job.org}{" "}
                  <span className="font-mono text-xs text-muted">
                    {job.period}
                  </span>
                </p>
                {job.note && (
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {job.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.education && (
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            Education
          </h2>
          <p className="mt-3 leading-relaxed">{data.education}</p>
        </section>
      )}

      {traces.length > 0 && (
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            Proof of thinking
          </h2>
          <ul className="mt-3 space-y-3">
            {traces.map((trace) => (
              <li key={trace.slug}>
                <Link
                  href={`/traces/${trace.slug}`}
                  className="text-signal underline underline-offset-4"
                >
                  {trace.question}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12 rounded-lg border border-hairline bg-surface p-6">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
          Contact
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          <a href={`mailto:${site.email}`} className="text-signal">
            {site.email}
          </a>
          <a href={site.linkedin} className="hover:text-signal">
            LinkedIn
          </a>
          <a href={site.github} className="hover:text-signal">
            GitHub
          </a>
          <a href={site.resume} className="hover:text-signal">
            Résumé (PDF)
          </a>
        </div>
      </section>
    </div>
  );
}
