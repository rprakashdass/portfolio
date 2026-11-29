import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPage } from "@/lib/content";
import { mdxComponents } from "@/lib/mdx-components";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Prakash Dass works on platform engineering, Kubernetes, Linux networking, and infrastructure automation.",
};

export default function AboutPage() {
  const page = getPage("about");
  if (!page) return null;
  const role = page.data.role as string | undefined;
  const location = page.data.location as string | undefined;
  const subtitle = [site.shortName, role, location].filter(Boolean).join(" · ");

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">About</h1>
      <p className="mt-4 leading-relaxed text-muted">{subtitle}</p>

      <div className="prose-trace mt-12">
        <MDXRemote source={page.content} components={mdxComponents} />
      </div>
    </div>
  );
}
