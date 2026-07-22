import type { Metadata } from "next";
import Link from "next/link";
import { getTraces } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Prakash Dass — platform engineer. Current role, experience, education, selected work, and résumé in one place.",
};

const stack = [
  "Kubernetes",
  "GKE",
  "Helm",
  "ArgoCD",
  "GitHub Actions",
  "Linux",
  "Networking",
  "Observability",
  "CI/CD",
  "Python",
  "TypeScript",
];

export default function WorkPage() {
  const traces = getTraces().slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-prose px-6 py-12">
      <h1 className="font-mono text-2xl font-semibold tracking-tight">Work</h1>
      <p className="mt-4 leading-relaxed text-muted">
        Everything a recruiter or hiring manager needs, on one page. For how I
        actually think, see <Link href="/traces" className="text-signal underline underline-offset-4">Traces</Link>.
      </p>

      <section className="mt-12">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
          Currently
        </h2>
        <p className="mt-3 leading-relaxed">
          <strong>SDE I Intern, Platform Team — Increff</strong> (2026 —
          present). Kubernetes on GKE, Helm, ArgoCD-based GitOps, GitHub
          Actions CI/CD, observability, and infrastructure automation.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
          Stack
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {stack.map((item) => (
            <li
              key={item}
              className="rounded-md border border-hairline px-2.5 py-1 font-mono text-xs text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
          Before
        </h2>
        <ul className="mt-3 space-y-6">
          <li>
            <p className="font-medium">
              Machine Learning Trainee — Infosys Springboard{" "}
              <span className="font-mono text-xs text-muted">2024</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Proctored ML program; built a KNN heart-disease classifier with a
              remote team of four.
            </p>
          </li>
          <li>
            <p className="font-medium">
              Community Service Director — Rotaract Club of SIET{" "}
              <span className="font-mono text-xs text-muted">2023–2025</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Led a team of 8 across 20+ community and technical projects,
              including custom web apps for event engagement.
            </p>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
          Education
        </h2>
        <p className="mt-3 leading-relaxed">
          B.Tech, Artificial Intelligence &amp; Machine Learning — Sri Shakthi
          Institute of Engineering and Technology, 2022–2026. CGPA 8.5/10.
        </p>
      </section>

      {traces.length > 0 && (
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            Proof of thinking
          </h2>
          <ul className="mt-3 space-y-3">
            {traces.map((trace) => (
              <li key={trace.slug}>
                <Link
                  href={`/traces/${trace.slug}`}
                  className="text-signal underline underline-offset-4"
                >
                  {trace.question}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12 rounded-lg border border-hairline bg-surface p-6">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
          Contact
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          <a href={`mailto:${site.email}`} className="text-signal">
            {site.email}
          </a>
          <a href={site.linkedin} className="hover:text-signal">
            LinkedIn
          </a>
          <a href={site.github} className="hover:text-signal">
            GitHub
          </a>
          <a href={site.resume} className="hover:text-signal">
            Résumé (PDF)
          </a>
        </div>
      </section>
    </div>
  );
}
