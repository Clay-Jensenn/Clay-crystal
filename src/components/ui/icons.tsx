import type { SVGProps } from "react";

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * The radiating "petal" marks around the wordmark in the official logo,
 * redrawn as a reusable ornament (the logo itself is always used as supplied).
 */
export function Sunburst({ petals = 16, ...props }: SVGProps<SVGSVGElement> & { petals?: number }) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden {...props}>
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i;
        const long = i % 2 === 0;
        return (
          <ellipse
            key={i}
            cx="50"
            cy={long ? 9 : 12}
            rx={long ? 2.6 : 1.8}
            ry={long ? 7 : 4.6}
            transform={`rotate(${angle} 50 50)`}
          />
        );
      })}
    </svg>
  );
}

/** Soft brush-stroke blob, after the painted shapes in the logo background. */
export function BrushBlob(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 600 600" aria-hidden {...props}>
      <path
        fill="currentColor"
        d="M421 72c62 33 117 96 128 168 12 77-21 160-78 214-58 55-140 81-219 76-80-5-156-42-190-106C28 360 37 268 79 197 122 125 197 75 274 58c51-11 103-11 147 14Z"
      />
    </svg>
  );
}
