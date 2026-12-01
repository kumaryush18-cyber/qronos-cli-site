import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A light that travels around the border of the box it wraps.
 *
 * The path has to be measured: `offset-path: path()` needs real pixel numbers, so
 * this stays a client-only decoration. It renders nothing on the server, which is
 * also what keeps it out of the hydration comparison.
 *
 * The design is lifted from the Qronos AI landing page (a `StarBorderCard`), which
 * in turn is the usual "light orbiting a card" shape: a radial blob on an offset
 * path with a small blur.
 */
export function StarBorder({
  children,
  className,
  duration = 7,
  width = 170,
  radius = 11,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds for one full lap. */
  duration?: number;
  /** Width of the light blob in pixels. */
  width?: number;
  /** Corner radius, so the light traces the card it actually wraps. */
  radius?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);


  return (
    <div
      ref={ref}
      className={cn("star-border-ring relative isolate overflow-hidden p-px", className)}
      style={
        {
          "--star-duration": duration,
          "--star-width": `${width}px`,
          borderRadius: `${radius}px`,
        } as CSSProperties
      }
    >
      {/*
       * The light rides UNDER the card, inside the 1px padding ring, and the card
       * surface covers all of it except that ring. Without the covering surface the
       * blob is simply painted on top of the card, which is what looked like a
       * white smear stuck to one edge instead of a light moving around the border.
       */}
      {/* Always rendered: the sweep needs no measurement, so a card that has not
          been measured yet still shows light instead of nothing. */}
      <span aria-hidden="true" className="star-light" />
      <div className="star-inner relative z-[1] h-full" style={{ borderRadius: `${Math.max(0, radius - 1)}px` }}>
        {children}
      </div>
    </div>
  );
}
