import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who Prakash Dass is — the packet-trace story, an engineering philosophy, Rotaract, travel, and the person behind the terminal.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="font-mono text-2xl font-semibold tracking-tight">
            About
          </h1>
          <p className="mt-4 leading-relaxed text-muted">
            {site.shortName}. Platform engineer at Increff. Coimbatore, India.
          </p>
        </div>
        <Image
          src="/me/prakashdass.jpg"
          alt="Portrait of Prakash Dass"
          width={96}
          height={96}
          className="rounded-lg border border-hairline object-cover"
        />
      </div>

      <section className="prose-trace mt-12">
        <h2>The story</h2>
        <p>
          I used to fix things by changing YAML until the error went away. One
          evening, on the platform team at Increff, I traced a single packet
          through a Kubernetes node instead — namespaces, veth pairs, iptables,
          all the way down — and I&apos;ve never worked the same way since.
        </p>
        <p>
          That night taught me what I actually enjoy: not using systems, but
          understanding them. The invisible parts of software — the operating
          system, the network, the layers underneath every abstraction — are
          where I want to spend my career.
        </p>

        <h2>How I work</h2>
        <p>
          I go deep where it matters, and I&apos;ve learned the hard way where
          it doesn&apos;t — depth once cost me sleep, meals, and deadlines
          before I learned to calibrate it. I draw diagrams because that&apos;s
          how I think. I write things down because that&apos;s how I
          understand. When reality and the plan disagree, I say so out loud.
          And I believe the best infrastructure — like the best help — is the
          kind you never have to notice.
        </p>

        <h2>Beyond the terminal</h2>
        <p>
          I&apos;ve served with the Rotaract Club of SIET as Community Service
          Director, leading a team of eight through twenty-plus community and
          technical projects. Giving back isn&apos;t a side note for me —
          engineering only matters when it quietly improves someone&apos;s
          life.
        </p>
        <p>
          Otherwise: travelling, photographing what I find, reading, and
          showing up at conferences to meet people who love this craft.
        </p>

        <h2>Here, on this site</h2>
        <p>
          <Link href="/traces">Traces</Link> are systems followed to the
          bottom. The <Link href="/log">Log</Link> is my learning in public.
          The <Link href="/lab">Lab</Link> is where things break on purpose.
          What I&apos;m doing right now lives on <Link href="/now">/now</Link>,
          and the tools I use on <Link href="/uses">/uses</Link>. If
          you&apos;re evaluating me for work, <Link href="/work">/work</Link>{" "}
          has everything in one place.
        </p>
      </section>
    </div>
  );
}
