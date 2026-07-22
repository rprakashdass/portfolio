import { DiagramFrame } from "@/components/site/DiagramFrame";
import { PacketJourney } from "@/components/diagrams/PacketJourney";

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
  DiagramFrame,
  PacketJourney,
  StillLearning,
};
