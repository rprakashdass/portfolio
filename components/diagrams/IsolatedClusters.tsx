/**
 * Context-isolated cluster workflow: each tmux session pins its own HTTPS_PROXY
 * to a dedicated IAP tunnel, so a command in one session can never reach another
 * cluster. Inline, theme-aware SVG animated by DiagramFrame.
 */
export function IsolatedClusters() {
  const ink = "var(--color-ink)";
  const muted = "var(--color-muted)";
  const signal = "var(--color-signal)";
  const mono = "var(--font-mono)";

  const box = { fill: "none", stroke: ink, strokeWidth: 1.5, rx: 6 } as const;
  const label = { fontFamily: mono, fontSize: 12, fill: ink } as const;
  const sub = { fontFamily: mono, fontSize: 11, fill: muted } as const;
  const note = { fontFamily: mono, fontSize: 10, fill: muted } as const;
  const flow = { stroke: signal, strokeWidth: 2, fill: "none" } as const;

  return (
    <svg
      viewBox="0 0 860 440"
      role="img"
      aria-label="Inside one terminal, two tmux sessions run side by side: k8s-dev with HTTPS_PROXY set to localhost:8891, and k8s-prod set to localhost:8883. Each session's proxy points to its own IAP tunnel — one to the dev bastion, one to the prod bastion — which reach the dev and prod GKE clusters respectively. The proxy is scoped per session, so a command in one can never reach the other cluster."
      className="mx-auto h-auto w-full min-w-[560px] max-w-[820px]"
    >
      {/* terminal container */}
      <rect x="30" y="28" width="800" height="190" {...box} stroke={muted} />
      <text x="48" y="50" {...note}>
        one terminal (Ghostty)
      </text>

      {/* dev session */}
      <rect x="60" y="66" width="350" height="138" {...box} stroke={signal} />
      <text x="80" y="92" {...label} fill={signal}>
        tmux · k8s-dev
      </text>
      <text x="80" y="118" {...sub}>
        k9s
      </text>
      <text x="80" y="138" {...sub}>
        helm upgrade
      </text>
      <text x="80" y="182" {...note} fill={signal}>
        HTTPS_PROXY → localhost:8891
      </text>

      {/* prod session */}
      <rect x="450" y="66" width="350" height="138" {...box} stroke={signal} />
      <text x="470" y="92" {...label} fill={signal}>
        tmux · k8s-prod
      </text>
      <text x="470" y="118" {...sub}>
        stern logs
      </text>
      <text x="470" y="138" {...sub}>
        kubectl get po
      </text>
      <text x="470" y="182" {...note} fill={signal}>
        HTTPS_PROXY → localhost:8883
      </text>

      {/* IAP tunnels */}
      <rect x="110" y="270" width="250" height="54" {...box} />
      <text x="235" y="294" {...label} textAnchor="middle">
        IAP tunnel
      </text>
      <text x="235" y="312" {...sub} textAnchor="middle">
        dev bastion
      </text>

      <rect x="500" y="270" width="250" height="54" {...box} />
      <text x="625" y="294" {...label} textAnchor="middle">
        IAP tunnel
      </text>
      <text x="625" y="312" {...sub} textAnchor="middle">
        prod bastion
      </text>

      {/* clusters */}
      <rect x="110" y="364" width="250" height="54" {...box} stroke={signal} />
      <text x="235" y="396" {...label} textAnchor="middle">
        GKE dev cluster
      </text>

      <rect x="500" y="364" width="250" height="54" {...box} stroke={signal} />
      <text x="625" y="396" {...label} textAnchor="middle">
        GKE prod cluster
      </text>

      {/* dev arrows */}
      <path d="M 235 204 V 270" {...flow} />
      <path d="M 230 264 L 235 272 L 240 264" {...flow} />
      <path d="M 235 324 V 364" {...flow} />
      <path d="M 230 358 L 235 366 L 240 358" {...flow} />

      {/* prod arrows */}
      <path d="M 625 204 V 270" {...flow} />
      <path d="M 620 264 L 625 272 L 630 264" {...flow} />
      <path d="M 625 324 V 364" {...flow} />
      <path d="M 620 358 L 625 366 L 630 358" {...flow} />
    </svg>
  );
}
