import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-prose border-t border-hairline px-6 py-10">
      <div className="flex flex-col gap-4 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · traced by hand
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
          <a href={site.github} className="hover:text-ink">GitHub</a>
          <a href={site.linkedin} className="hover:text-ink">LinkedIn</a>
          <a href="/rss.xml" className="hover:text-ink">RSS</a>
          <Link href="/work" className="hover:text-ink">Work with me</Link>
          <Link href="/now" className="hover:text-ink">Now</Link>
          <Link href="/uses" className="hover:text-ink">Uses</Link>
        </nav>
      </div>
    </footer>
  );
}
