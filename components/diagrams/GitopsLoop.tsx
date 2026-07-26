/**
 * GitOps loop: git is the source of truth; CI writes to it, ArgoCD reconciles
 * the cluster toward it. Inline, theme-aware SVG animated by DiagramFrame.
 */
export function GitopsLoop() {
  const ink = "var(--color-ink)";
  const muted = "var(--color-muted)";
  const signal = "var(--color-signal)";
  const mono = "var(--font-mono)";

  const box = { fill: "none", stroke: ink, strokeWidth: 1.5, rx: 6 } as const;
  const label = { fontFamily: mono, fontSize: 12, fill: ink } as const;
  const sub = { fontFamily: mono, fontSize: 10, fill: muted } as const;
  const note = { fontFamily: mono, fontSize: 9.5, fill: muted } as const;
  const flow = { stroke: signal, strokeWidth: 2, fill: "none" } as const;

  return (
    <svg
      viewBox="0 0 880 380"
      role="img"
      aria-label="A commit triggers GitHub Actions to build and push an image; Image Updater commits the new tag back to the git repo, which holds desired state. ArgoCD watches the repo, compares it against the live cluster, and syncs the Helm release so the cluster converges to what git describes; it keeps observing the cluster for drift."
      className="mx-auto h-auto w-full min-w-[560px] max-w-[840px]"
    >
      {/* git hub */}
      <rect x="40" y="156" width="150" height="68" {...box} stroke={signal} />
      <text x="115" y="186" {...label} textAnchor="middle">
        git repo
      </text>
      <text x="115" y="205" {...sub} textAnchor="middle">
        desired state
      </text>

      {/* build path (top) */}
      <rect x="280" y="38" width="170" height="56" {...box} />
      <text x="365" y="62" {...label} textAnchor="middle">
        GitHub Actions
      </text>
      <text x="365" y="80" {...sub} textAnchor="middle">
        build + push image
      </text>

      <rect x="500" y="38" width="140" height="56" {...box} />
      <text x="570" y="62" {...label} textAnchor="middle">
        registry
      </text>
      <text x="570" y="80" {...sub} textAnchor="middle">
        image:sha
      </text>

      <rect x="690" y="38" width="160" height="56" {...box} />
      <text x="770" y="62" {...label} textAnchor="middle">
        Image Updater
      </text>
      <text x="770" y="80" {...sub} textAnchor="middle">
        commits new tag
      </text>

      {/* sync path (bottom) */}
      <rect x="280" y="286" width="170" height="56" {...box} stroke={signal} />
      <text x="365" y="310" {...label} textAnchor="middle">
        ArgoCD
      </text>
      <text x="365" y="328" {...sub} textAnchor="middle">
        compare + sync
      </text>

      <rect x="500" y="286" width="200" height="56" {...box} />
      <text x="600" y="310" {...label} textAnchor="middle">
        cluster
      </text>
      <text x="600" y="328" {...sub} textAnchor="middle">
        Helm release → Pods
      </text>

      {/* build arrows */}
      <path d="M 192 174 L 280 68" {...flow} />
      <path d="M 272 66 L 282 66 L 278 76" {...flow} />
      <text x="228" y="112" {...note}>
        on commit
      </text>

      <path d="M 450 66 H 500" {...flow} />
      <path d="M 494 61 L 502 66 L 494 71" {...flow} />

      <path d="M 640 66 H 690" {...flow} />
      <path d="M 684 61 L 692 66 L 684 71" {...flow} />

      {/* feedback: Image Updater writes tag back to git */}
      <path d="M 770 94 C 770 150 430 118 196 170" {...flow} />
      <path d="M 205 165 L 194 171 L 202 178" {...flow} />
      <text x="470" y="126" {...note} textAnchor="middle">
        writes image tag back to git
      </text>

      {/* sync arrows */}
      <path d="M 192 206 L 280 314" {...flow} />
      <path d="M 272 305 L 282 314 L 270 318" {...flow} />
      <text x="222" y="272" {...note}>
        watches
      </text>

      <path d="M 450 314 H 500" {...flow} />
      <path d="M 494 309 L 502 314 L 494 319" {...flow} />
      <text x="475" y="305" {...note} textAnchor="middle">
        syncs
      </text>

      {/* drift observation (dashed back) */}
      <path
        d="M 600 342 C 540 372 430 372 368 344"
        {...flow}
        strokeDasharray="4 4"
      />
      <path d="M 376 340 L 366 345 L 373 353" {...flow} />
      <text x="484" y="372" {...note} textAnchor="middle">
        observes drift
      </text>
    </svg>
  );
}
