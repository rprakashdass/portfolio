import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type TraceMeta = {
  slug: string;
  title: string;
  question: string;
  date: string;
  summary: string;
  draft?: boolean;
};

export type LabMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  repo?: string;
  draft?: boolean;
};

export type LogMonth = {
  slug: string; // e.g. "2026-07"
  title: string;
  content: string;
};

function readDir(dir: string) {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), "utf8");
      const { data, content } = matter(raw);
      return { slug: f.replace(/\.mdx$/, ""), data, content };
    });
}

export function getTraces(): (TraceMeta & { content: string })[] {
  return readDir("traces")
    .map(({ slug, data, content }) => ({
      slug,
      title: data.title as string,
      question: data.question as string,
      date: data.date as string,
      summary: data.summary as string,
      draft: Boolean(data.draft),
      content,
    }))
    .filter((t) => !t.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getTrace(slug: string) {
  return getTraces().find((t) => t.slug === slug) ?? null;
}

export function getLabEntries(): (LabMeta & { content: string })[] {
  return readDir("lab")
    .map(({ slug, data, content }) => ({
      slug,
      title: data.title as string,
      date: data.date as string,
      summary: data.summary as string,
      repo: data.repo as string | undefined,
      draft: Boolean(data.draft),
      content,
    }))
    .filter((t) => !t.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getLabEntry(slug: string) {
  return getLabEntries().find((t) => t.slug === slug) ?? null;
}

/** Singleton prose pages (now, uses, …) — one MDX file each, in content/pages. */
export function getPage(name: string): {
  data: Record<string, unknown>;
  content: string;
} | null {
  const full = path.join(CONTENT_DIR, "pages", `${name}.mdx`);
  if (!fs.existsSync(full)) return null;
  const { data, content } = matter(fs.readFileSync(full, "utf8"));
  return { data, content };
}

export function getLogMonths(): LogMonth[] {
  return readDir("log")
    .map(({ slug, data, content }) => ({
      slug,
      title: (data.title as string) ?? slug,
      content,
    }))
    .sort((a, b) => b.slug.localeCompare(a.slug));
}
