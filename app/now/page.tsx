import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Now",
  description: "What Prakash Dass is focused on right now.",
};

export default function NowPage() {
  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">Now</h1>
      <p className="mt-2 font-mono text-xs text-muted">
        updated 2026-07 · inspired by nownow.com
      </p>
      <div className="prose-trace mt-10">
        <ul>
          <li>
            Working on the platform team at Increff — Kubernetes, GitOps,
            observability.
          </li>
          <li>
            Tracing Kubernetes networking internals and publishing what I find.
          </li>
          <li>Building this site into a home that lasts a decade.</li>
          <li>Volunteering with Rotaract when I&apos;m not at a keyboard.</li>
        </ul>
      </div>
    </div>
  );
}
