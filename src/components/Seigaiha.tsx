import { useId } from "react";
import { cn } from "@/lib/utils";

// Japanese seigaiha (wave) motif, used as a low-opacity overlay on dark surfaces.
export function Seigaiha({ className }: { className?: string }) {
  const id = useId();
  const rings = [19, 14, 9, 4];
  const scale = (cx: number, cy: number) => (
    <g key={`${cx}-${cy}`}>
      <circle cx={cx} cy={cy} r={20} fill="#0B0B0C" />
      {rings.map((r) => (
        <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeWidth="1.1" />
      ))}
    </g>
  );
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <defs>
        <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse">
          {scale(0, 10)}
          {scale(40, 10)}
          {scale(20, 20)}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
