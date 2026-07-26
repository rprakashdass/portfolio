/**
 * The apply path: from `kubectl apply` to a running Pod. Every component watches
 * the API server and reacts — nothing is pushed. Inline, theme-aware SVG.
 */
export function KubernetesApply() {
  const ink = "var(--color-ink)";
  const muted = "var(--color-muted)";
  const signal = "var(--color-signal)";
  const mono = "var(--font-mono)";

  const box = { fill: "none", stroke: ink, strokeWidth: 1.5, rx: 6 } as const;
  const label = { fontFamily: mono, fontSize: 12, fill: ink } as const;
  const sub = { fontFamily: mono, fontSize: 9.5, fill: muted } as const;
  const note = { fontFamily: mono, fontSize: 9.5, fill: muted } as const;
  const flow = { stroke: signal, strokeWidth: 2, fill: "none" } as const;

  return (
    <svg
      viewBox="0 0 900 300"
      role="img"
      aria-label="kubectl apply sends a manifest to the API server, which validates it and persists it to etcd. Controllers notice the new desired state and create Pod objects; the scheduler assigns each Pod to a node; the kubelet on that node calls the container runtime to pull images and start the containers until the Pod is running."
      className="mx-auto h-auto w-full min-w-[560px] max-w-[860px]"
    >
      {/* main row */}
      <rect x="20" y="92" width="110" height="58" {...box} />
      <text x="75" y="116" {...label} textAnchor="middle">
        kubectl
      </text>
      <text x="75" y="134" {...sub} textAnchor="middle">
        apply -f
      </text>

      <rect x="170" y="92" width="150" height="58" {...box} stroke={signal} />
      <text x="245" y="116" {...label} textAnchor="middle">
        API server
      </text>
      <text x="245" y="134" {...sub} textAnchor="middle">
        validate + admit
      </text>

      <rect x="360" y="92" width="150" height="58" {...box} />
      <text x="435" y="116" {...label} textAnchor="middle">
        controllers
      </text>
      <text x="435" y="134" {...sub} textAnchor="middle">
        Deploy → RS → Pod
      </text>

      <rect x="550" y="92" width="140" height="58" {...box} />
      <text x="620" y="116" {...label} textAnchor="middle">
        scheduler
      </text>
      <text x="620" y="134" {...sub} textAnchor="middle">
        assign a node
      </text>

      <rect x="730" y="92" width="150" height="58" {...box} />
      <text x="805" y="116" {...label} textAnchor="middle">
        kubelet
      </text>
      <text x="805" y="134" {...sub} textAnchor="middle">
        make it real
      </text>

      {/* drop-downs */}
      <rect x="170" y="212" width="150" height="48" {...box} />
      <text x="245" y="234" {...label} textAnchor="middle">
        etcd
      </text>
      <text x="245" y="250" {...sub} textAnchor="middle">
        cluster state
      </text>

      <rect x="730" y="212" width="150" height="48" {...box} stroke={signal} />
      <text x="805" y="234" {...label} textAnchor="middle">
        Pod
      </text>
      <text x="805" y="250" {...sub} textAnchor="middle">
        containers running
      </text>

      {/* row arrows */}
      <path d="M 130 121 H 170" {...flow} />
      <path d="M 164 116 L 172 121 L 164 126" {...flow} />

      <path d="M 320 121 H 360" {...flow} />
      <path d="M 354 116 L 362 121 L 354 126" {...flow} />

      <path d="M 510 121 H 550" {...flow} />
      <path d="M 544 116 L 552 121 L 544 126" {...flow} />

      <path d="M 690 121 H 730" {...flow} />
      <path d="M 724 116 L 732 121 L 724 126" {...flow} />

      {/* API server <-> etcd */}
      <path d="M 245 150 V 212" {...flow} />
      <path d="M 240 206 L 245 214 L 250 206" {...flow} />
      <path d="M 240 156 L 245 148 L 250 156" {...flow} />
      <text x="258" y="185" {...note}>
        read / write
      </text>

      {/* kubelet -> Pod */}
      <path d="M 805 150 V 212" {...flow} />
      <path d="M 800 206 L 805 214 L 810 206" {...flow} />
      <text x="818" y="185" {...note}>
        starts
      </text>

      <text x="435" y="185" {...note} textAnchor="middle">
        every component watches the API server and reacts — nothing is pushed
      </text>
    </svg>
  );
}
