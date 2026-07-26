/**
 * The founding trace diagram: a packet's path through a Kubernetes node.
 * Inline SVG, theme-aware via CSS custom properties, animated by DiagramFrame.
 */
export function PacketJourney() {
  const ink = "var(--color-ink)";
  const muted = "var(--color-muted)";
  const signal = "var(--color-signal)";
  const mono = "var(--font-mono)";

  const box = {
    fill: "none",
    stroke: ink,
    strokeWidth: 1.5,
    rx: 6,
  } as const;

  const label = {
    fontFamily: mono,
    fontSize: 12,
    fill: ink,
  } as const;

  const sub = {
    fontFamily: mono,
    fontSize: 10,
    fill: muted,
  } as const;

  return (
    <svg
      viewBox="0 0 880 320"
      role="img"
      aria-label="A packet enters a Kubernetes node at eth0, passes through iptables where conntrack and kube-proxy DNAT rewrite the Service IP to a Pod IP, crosses the CNI bridge into a veth pair, and arrives at the application socket inside the Pod's network namespace."
      className="mx-auto h-auto w-full min-w-[560px] max-w-[820px]"
    >
      {/* node boundary */}
      <rect x="70" y="20" width="790" height="280" {...box} stroke={muted} />
      <text x="90" y="44" {...sub}>
        linux node
      </text>

      {/* incoming packet */}
      <text x="10" y="158" {...label} fill={signal}>
        pkt
      </text>
      <path d="M 40 154 H 100" stroke={signal} strokeWidth={2} fill="none" />
      <path d="M 94 148 L 104 154 L 94 160" stroke={signal} strokeWidth={2} fill="none" />

      {/* eth0 */}
      <rect x="106" y="126" width="90" height="56" {...box} />
      <text x="125" y="150" {...label}>
        eth0
      </text>
      <text x="118" y="168" {...sub}>
        node NIC
      </text>

      {/* arrow */}
      <path d="M 196 154 H 240" stroke={signal} strokeWidth={2} fill="none" />
      <path d="M 234 148 L 244 154 L 234 160" stroke={signal} strokeWidth={2} fill="none" />

      {/* iptables */}
      <rect x="246" y="106" width="160" height="96" {...box} />
      <text x="266" y="132" {...label}>
        iptables
      </text>
      <text x="266" y="150" {...sub}>
        PREROUTING → KUBE-SVC
      </text>
      <text x="266" y="166" {...sub}>
        conntrack + DNAT
      </text>
      <text x="266" y="190" {...sub} fill={signal}>
        10.96.x.x → 10.244.x.x
      </text>

      {/* arrow */}
      <path d="M 406 154 H 450" stroke={signal} strokeWidth={2} fill="none" />
      <path d="M 444 148 L 454 154 L 444 160" stroke={signal} strokeWidth={2} fill="none" />

      {/* bridge */}
      <rect x="456" y="126" width="120" height="56" {...box} />
      <text x="476" y="150" {...label}>
        cni0
      </text>
      <text x="476" y="168" {...sub}>
        CNI bridge
      </text>

      {/* arrow */}
      <path d="M 576 154 H 620" stroke={signal} strokeWidth={2} fill="none" />
      <path d="M 614 148 L 624 154 L 614 160" stroke={signal} strokeWidth={2} fill="none" />

      {/* veth */}
      <rect x="626" y="126" width="86" height="56" {...box} />
      <text x="646" y="150" {...label}>
        vethX
      </text>
      <text x="640" y="168" {...sub}>
        veth pair
      </text>

      {/* arrow into pod */}
      <path d="M 712 154 H 748" stroke={signal} strokeWidth={2} fill="none" />
      <path d="M 742 148 L 752 154 L 742 160" stroke={signal} strokeWidth={2} fill="none" />

      {/* pod netns */}
      <rect x="754" y="88" width="90" height="132" {...box} stroke={signal} />
      <text x="766" y="112" {...sub} fill={signal}>
        pod netns
      </text>
      <text x="770" y="146" {...label}>
        eth0
      </text>
      <path d="M 796 158 V 180" stroke={signal} strokeWidth={2} fill="none" />
      <path d="M 790 174 L 796 184 L 802 174" stroke={signal} strokeWidth={2} fill="none" />
      <text x="768" y="204" {...label}>
        app:8080
      </text>

      {/* kube-proxy annotation */}
      <text x="266" y="248" {...sub}>
        * kube-proxy wrote these rules; it never touches the packet
      </text>
      <path d="M 320 226 V 210" stroke={muted} strokeWidth={1} fill="none" />
    </svg>
  );
}
