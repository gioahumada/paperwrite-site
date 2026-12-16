import type { CSSProperties } from "react";

export interface SkeletonProps {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}

/** What stands in for something still loading, shaped like it, with a light sweeping over
 * it. Never a "Loading…" line or a spinner. */
export function Skeleton({ width = "100%", height }: SkeletonProps) {
  return <div aria-hidden className="pw-skeleton" style={{ width, height }} />;
}

/** Lines of text still loading, the last one shorter. */
export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div aria-busy className="pw-skeleton-text">
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton key={index} width={index === lines - 1 ? "60%" : "100%"} />
      ))}
    </div>
  );
}
