import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPage } from "@/lib/content";
import { mdxComponents } from "@/lib/mdx-components";

export const metadata: Metadata = {
  title: "Now",
  description: "What Prakash Dass is focused on right now.",
};

export default function NowPage() {
  const page = getPage("now");
  if (!page) return null;
  const updated = page.data.updated as string | undefined;

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">Now</h1>
      {updated && (
        <p className="mt-2 font-mono text-xs text-muted">updated {updated}</p>
      )}
      <div className="prose-trace mt-10">
        <MDXRemote source={page.content} components={mdxComponents} />
      </div>
    </div>
  );
}
