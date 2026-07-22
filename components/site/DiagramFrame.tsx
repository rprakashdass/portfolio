"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Wraps a diagram: bleeds wider than the prose column.
 *
 * Two ways to use it:
 *   1. Drop in an exported image (the easy path — draw in Excalidraw, export
 *      SVG/PNG to /public/diagrams, reference it):
 *        <DiagramFrame src="/diagrams/my-trace.svg" alt="..." caption="..." />
 *   2. Pass an inline SVG component as children (the hand-coded path); it then
 *      plays the self-drawing stroke animation once, on first scroll into view.
 */
export function DiagramFrame({
  src,
  alt,
  caption,
  children,
}: {
  src?: string;
  alt?: string;
  caption?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={ref}
      className="relative left-1/2 my-10 w-screen max-w-bleed -translate-x-1/2 px-6"
    >
      <div
        className={`diagram-draw overflow-x-auto rounded-lg border border-hairline bg-surface p-4 sm:p-6 ${
          drawn ? "is-drawn" : ""
        }`}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt ?? ""} className="mx-auto h-auto w-full" />
        ) : (
          children
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center font-mono text-xs text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
