import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPage } from "@/lib/content";
import { mdxComponents } from "@/lib/mdx-components";

export const metadata: Metadata = {
  title: "Uses",
  description: "The tools Prakash Dass works with, daily.",
};

export default function UsesPage() {
  const page = getPage("uses");
  if (!page) return null;
  const intro = page.data.intro as string | undefined;

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">Uses</h1>
      {intro && (
        <p className="mt-4 leading-relaxed text-muted">{intro}</p>
      )}
      <div className="uses mt-8">
        <MDXRemote source={page.content} components={mdxComponents} />
      </div>
    </div>
  );
}
