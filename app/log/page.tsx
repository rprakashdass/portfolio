import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getLogMonths } from "@/lib/content";
import { mdxComponents } from "@/lib/mdx-components";

export const metadata: Metadata = {
  title: "Log",
  description:
    "A running work log — what I'm building, learning, and still confused by, a few sentences at a time.",
};

export default function LogPage() {
  const months = getLogMonths();

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">Log</h1>
      <p className="mt-4 leading-relaxed text-muted">
        Learning in public, a few sentences at a time. Unpolished on purpose —
        this is the working record, not the highlight reel.
      </p>

      <div className="mt-12 space-y-16">
        {months.map((month) => (
          <section key={month.slug} id={month.slug}>
            <h2 className="border-b border-hairline pb-2 font-mono text-sm font-semibold uppercase tracking-wider text-muted">
              {month.title}
            </h2>
            <div className="prose-trace mt-6 [&_h2]:mt-8 [&_h2]:text-sm [&_h2]:text-signal [&_h2]:before:content-['$_']">
              <MDXRemote source={month.content} components={mdxComponents} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
