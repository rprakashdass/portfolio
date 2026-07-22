# Writing content

Everything on the site (except the fixed pages) is a Markdown/MDX file in this
folder. Write a file, commit, push — the site rebuilds and deploys itself.
That's the whole workflow. No dashboard, no database, no CMS.

```
content/
  traces/   → the diagram-first deep dives (your flagship writing)
  log/      → short "what I'm learning" notes, one file per month
  lab/      → projects, home-lab experiments, open source
  pages/    → singleton pages you edit in place (now.mdx, uses.mdx)
  _templates/ → copy these to start a new entry (never shown on the site)
```

---

## Add a new trace

1. Copy `_templates/trace.mdx` into `traces/` and rename it to a URL-friendly
   slug, e.g. `traces/how-dns-resolves-in-kubernetes.mdx`.
   The filename **is** the URL: `/traces/how-dns-resolves-in-kubernetes`.
2. Fill in the frontmatter (the block between the `---` lines):
   - `title`   — shown on the page + browser tab + RSS
   - `question` — the real question you're answering (this is the big heading)
   - `date`    — `YYYY-MM-DD`, controls ordering (newest first)
   - `summary` — one or two sentences; shown in lists, RSS, and link previews
3. Write the body. Keep the shape: **question → trace → what I understood →
   what I still don't know.** The last part is not optional — it's the honesty
   that makes the rest trustworthy.
4. `git add`, `git commit`, `git push`. Done.

### Drafts
Add `draft: true` to the frontmatter. Draft entries show up when you run
`pnpm dev` locally but are hidden from the live site until you remove the line.

---

## Add a diagram (your signature — keep it easy)

Diagrams are the point, so the workflow is deliberately low-friction:

1. Draw it in **Excalidraw** (excalidraw.com).
2. Export as **SVG** (File → Export → SVG). Save the `.svg` into
   `public/diagrams/`, e.g. `public/diagrams/dns-resolution.svg`.
   Also commit the `.excalidraw` source next to it so future-you can edit it.
3. Drop it into the trace anywhere in the body:

   ```mdx
   <DiagramFrame
     src="/diagrams/dns-resolution.svg"
     alt="A DNS query travelling from the pod to CoreDNS and back."
     caption="How a name becomes an IP inside the cluster."
   />
   ```

The `alt` text matters — it's what screen readers and search engines read, and
it's what shows if the image ever fails to load. Write it as a real sentence.

> The homepage packet diagram is hand-coded SVG (`components/diagrams/`) so it
> can draw itself stroke by stroke. You don't need to do that for every trace —
> exported Excalidraw SVGs are the normal path. Save the fancy animated ones for
> when a diagram really deserves the spotlight.

---

## Add a log entry

Open the current month's file in `log/` (e.g. `log/2026-07.mdx`). If the month
doesn't exist yet, copy `_templates/log-month.mdx` and rename it `YYYY-MM.mdx`.

Add a new `## YYYY-MM-DD` heading at the **top** (newest first) and write 3–5
honest sentences. Unpolished is the point — this is the working record, not the
highlight reel.

---

## Add a lab entry

Copy `_templates/lab.mdx` into `lab/`, rename to a slug, fill the frontmatter
(`title`, `date`, `summary`, optional `repo` link), write what you built, why,
and — most importantly — what broke. Use `draft: true` until it's ready.
