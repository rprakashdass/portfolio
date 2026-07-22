import type { Metadata } from "next";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPage } from "@/lib/content";
import { mdxComponents } from "@/lib/mdx-components";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who Prakash Dass is — the packet-trace story, an engineering philosophy, Rotaract, travel, and the person behind the terminal.",
};

export default function AboutPage() {
  const page = getPage("about");
  if (!page) return null;
  const role = page.data.role as string | undefined;
  const location = page.data.location as string | undefined;
  const subtitle = [site.shortName, role, location].filter(Boolean).join(" · ");

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="font-mono text-2xl font-semibold tracking-tight">
            About
          </h1>
          <p className="mt-4 leading-relaxed text-muted">{subtitle}</p>
        </div>
        <Image
          src="/me/prakashdass.jpg"
          alt="Portrait of Prakash Dass"
          width={96}
          height={96}
          className="rounded-lg border border-hairline object-cover"
        />
      </div>

      <div className="prose-trace mt-12">
        <MDXRemote source={page.content} components={mdxComponents} />
      </div>
    </div>
  );
}
