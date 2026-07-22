import Link from "next/link";
import { getTraces, getLogMonths } from "@/lib/content";
import { site } from "@/lib/site";

function latestLogEntries(limit: number) {
  const months = getLogMonths();
  const entries: { date: string; text: string }[] = [];
  for (const month of months) {
    const parts = month.content.split(/^## /m).slice(1);
    for (const part of parts) {
      const [heading, ...rest] = part.split("\n");
      const text = rest.join(" ").replace(/\{\/\*[\s\S]*?\*\/\}/g, "").trim();
      entries.push({ date: heading.trim(), text });
      if (entries.length >= limit) return entries;
    }
  }
  return entries;
}

export default function HomePage() {
  const featured = getTraces()[0];
  const logEntries = latestLogEntries(3);

  return (
    <div className="mx-auto w-full max-w-prose px-6">
      {/* Identity */}
      <section className="pb-24 pt-16 sm:pt-24">
        <h1 className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
          {site.tagline}
          <span
            aria-hidden
            className="ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] animate-blink bg-signal"
          />
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          I&apos;m <span className="text-ink">{site.shortName}</span>, a
          platform engineer. I trace systems until I understand them — then I
          draw what I found.
        </p>

        {/* The fork */}
        <div className="mt-10 flex flex-col gap-3 font-mono text-sm sm:flex-row">
          <Link
            href="/traces"
            className="rounded-md border border-hairline px-4 py-3 transition-colors hover:border-signal hover:text-signal"
          >
            Here for the systems? → Traces
          </Link>
          <Link
            href="/work"
            className="rounded-md border border-hairline px-4 py-3 text-muted transition-colors hover:border-signal hover:text-signal"
          >
            Evaluating me? → Work
          </Link>
        </div>
      </section>

      {/* Featured trace */}
      {featured && (
        <section className="border-t border-hairline py-16">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Latest trace
          </p>
          <Link href={`/traces/${featured.slug}`} className="group mt-4 block">
            <h2 className="font-mono text-xl font-semibold group-hover:text-signal">
              {featured.question}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">
              {featured.summary}
            </p>
            <p className="mt-4 font-mono text-sm text-signal">
              Follow the packet →
            </p>
          </Link>
        </section>
      )}

      {/* Log pulse */}
      {logEntries.length > 0 && (
        <section className="border-t border-hairline py-16">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            From the log
          </p>
          <ul className="mt-6 space-y-5">
            {logEntries.map((entry) => (
              <li key={entry.date} className="flex gap-4">
                <span className="shrink-0 font-mono text-xs leading-6 text-muted">
                  {entry.date}
                </span>
                <p className="text-sm leading-6">
                  {entry.text.length > 160
                    ? entry.text.slice(0, 160) + "…"
                    : entry.text}
                </p>
              </li>
            ))}
          </ul>
          <Link
            href="/log"
            className="mt-6 inline-block font-mono text-sm text-signal"
          >
            Full log →
          </Link>
        </section>
      )}

      {/* Human strip */}
      <section className="border-t border-hairline py-16">
        <p className="leading-relaxed text-muted">
          Away from the terminal I volunteer with Rotaract, travel with a
          camera, and believe engineering only matters when it quietly makes
          someone&apos;s life better.{" "}
          <Link
            href="/about"
            className="text-signal underline underline-offset-4"
          >
            More about me
          </Link>
        </p>
      </section>
    </div>
  );
}
