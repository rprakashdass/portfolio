import type { MetadataRoute } from "next";
import { getLabEntries, getTraces } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/traces",
    "/lab",
    "/log",
    "/about",
    "/work",
    "/now",
    "/uses",
  ].map((path) => ({ url: `${site.url}${path}` }));

  const traces = getTraces().map((trace) => ({
    url: `${site.url}/traces/${trace.slug}`,
    lastModified: trace.date,
  }));

  const lab = getLabEntries().map((entry) => ({
    url: `${site.url}/lab/${entry.slug}`,
    lastModified: entry.date,
  }));

  return [...staticPages, ...traces, ...lab];
}
