import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getTrace, getTraces } from "@/lib/content";
import { mdxComponents } from "@/lib/mdx-components";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getTraces().map((trace) => ({ slug: trace.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trace = getTrace(slug);
  if (!trace) return {};
  return {
    title: trace.title,
    description: trace.summary,
    openGraph: {
      type: "article",
      title: trace.title,
      description: trace.summary,
      url: `${site.url}/traces/${trace.slug}`,
    },
  };
}

export default async function TracePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trace = getTrace(slug);
  if (!trace) notFound();

  return (
    <article className="mx-auto w-full max-w-prose px-6 py-12">
      <header>
        <p className="font-mono text-xs text-muted">{trace.date} · trace</p>
        <h1 className="mt-3 font-mono text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
          {trace.question}
        </h1>
      </header>
      <div className="prose-trace mt-10">
        <MDXRemote source={trace.content} components={mdxComponents} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: trace.title,
            description: trace.summary,
            datePublished: trace.date,
            author: { "@type": "Person", name: site.name, url: site.url },
          }),
        }}
      />
    </article>
  );
}
