import Link from "next/link";
import { DiagramFrame } from "@/components/site/DiagramFrame";
import { PacketJourney } from "@/components/diagrams/PacketJourney";
import { GitopsLoop } from "@/components/diagrams/GitopsLoop";
import { KubernetesApply } from "@/components/diagrams/KubernetesApply";
import { IsolatedClusters } from "@/components/diagrams/IsolatedClusters";

/** Internal links navigate client-side; external links behave normally. */
function Anchor({
  href = "",
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

/**
 * "What I still don't know" — the mandatory closing callout of every trace.
 * Humility, made structural.
 */
function StillLearning({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-10 rounded-lg border border-hairline bg-surface p-5">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-signal">
        What I still don&apos;t know
      </p>
      <div className="prose-trace text-[0.9375rem]">{children}</div>
    </aside>
  );
}

export const mdxComponents = {
  a: Anchor,
  DiagramFrame,
  PacketJourney,
  GitopsLoop,
  KubernetesApply,
  IsolatedClusters,
  StillLearning,
};
