import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Uses",
  description: "The tools Prakash Dass works with, daily.",
};

// TODO(prakash): make this list yours — real hardware, real dotfiles, real tools.
const sections: { heading: string; items: string[] }[] = [
  {
    heading: "Daily drivers",
    items: [
      "Linux + zsh — home",
      "kubectl, k9s, helm — the cluster triad",
      "VS Code with vim keybindings",
    ],
  },
  {
    heading: "Tracing",
    items: [
      "tcpdump, ip, nsenter, conntrack — the packet toolkit",
      "Excalidraw — every diagram on this site starts here",
    ],
  },
  {
    heading: "This site",
    items: ["Next.js, MDX in git, Vercel — GitOps for words"],
  },
];

export default function UsesPage() {
  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">Uses</h1>
      <p className="mt-4 leading-relaxed text-muted">
        Tools earn their place here by being used, not by being new.
      </p>
      <div className="mt-12 space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
              {section.heading}
            </h2>
            <ul className="mt-3 space-y-2">
              {section.items.map((item) => (
                <li key={item} className="font-mono text-sm">
                  <span className="text-signal">$ </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
