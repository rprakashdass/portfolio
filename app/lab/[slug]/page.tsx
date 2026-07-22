import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getLabEntries, getLabEntry } from "@/lib/content";
import { mdxComponents } from "@/lib/mdx-components";

export function generateStaticParams() {
  return getLabEntries().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLabEntry(slug);
  if (!entry) return {};
  return { title: entry.title, description: entry.summary };
}

export default async function LabEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getLabEntry(slug);
  if (!entry) notFound();

  return (
    <article className="mx-auto w-full max-w-prose px-6 py-12">
      <header>
        <p className="font-mono text-xs text-muted">{entry.date} · lab</p>
        <h1 className="mt-3 font-mono text-2xl font-semibold tracking-tight">
          {entry.title}
        </h1>
        {entry.repo && (
          <a
            href={entry.repo}
            className="mt-3 inline-block font-mono text-sm text-signal underline underline-offset-4"
          >
            view source →
          </a>
        )}
      </header>
      <div className="prose-trace mt-10">
        <MDXRemote source={entry.content} components={mdxComponents} />
      </div>
    </article>
  );
}
