"use client";

import { cn } from "@/lib/cn";

/**
 * React Bits "Masonry" grid. Implemented with CSS columns so it works in the
 * static export with no layout JavaScript, staying responsive and reflowing as
 * items are filtered. Each child avoids breaking across columns.
 */
export function Masonry({
  children,
  className,
}: {
  children: React.ReactNode[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]",
        className,
      )}
    >
      {children.map((child, i) => (
        <div key={i} className="mb-4 break-inside-avoid">
          {child}
        </div>
      ))}
    </div>
  );
}
