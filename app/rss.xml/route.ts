import { getTraces } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const traces = getTraces();
  const items = traces
    .map(
      (trace) => `    <item>
      <title>${escapeXml(trace.title)}</title>
      <link>${site.url}/traces/${trace.slug}</link>
      <guid>${site.url}/traces/${trace.slug}</guid>
      <pubDate>${new Date(trace.date).toUTCString()}</pubDate>
      <description>${escapeXml(trace.summary)}</description>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.name)} — Traces</title>
    <link>${site.url}</link>
    <description>${escapeXml(site.supportLine)}</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
