import { cn } from "@/lib/utils"

/**
 * Brand mark for "Generations in Color":
 * an ellipse filled with the primary color, containing white
 * topographic contour lines that shift in shape over one another
 * like elevation lines on a map. Contours are clipped to the ellipse.
 */

const VIEW = 40
const CX = 20
const CY = 20
const RX = 19
const RY = 19

// Vertical contour lines that march left -> right across the ellipse,
// each shifting in shape over the last like a topographic cross-section.
// A line is drawn top-to-bottom, its x-position waving with elevation.
function contour(baseX: number, phase: number, amp: number): string {
  const steps = 40
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = t * VIEW
    // Two sine components so the curves feel organic, not uniform.
    const wave =
      amp * Math.sin(t * Math.PI * 2 + phase) +
      amp * 0.45 * Math.sin(t * Math.PI * 3.3 - phase)
    const x = baseX + wave
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`)
  }
  return `M ${pts.join(" L ")}`
}

// Lines packed across the width; spacing tightens toward the right
// so contours bunch like steeper terrain on that side.
const CONTOURS = [
  { x: 4.5, phase: 0.3, amp: 1.6, opacity: 0.42 },
  { x: 8.5, phase: 1.1, amp: 1.9, opacity: 0.52 },
  { x: 12.2, phase: 1.9, amp: 2.1, opacity: 0.62 },
  { x: 15.6, phase: 2.7, amp: 2.2, opacity: 0.72 },
  { x: 18.8, phase: 3.5, amp: 2.2, opacity: 0.82 },
  { x: 21.8, phase: 4.3, amp: 2.1, opacity: 0.9 },
  { x: 24.6, phase: 5.1, amp: 1.9, opacity: 0.95 },
  { x: 27.4, phase: 5.9, amp: 1.7, opacity: 0.88 },
  { x: 30.4, phase: 6.7, amp: 1.5, opacity: 0.72 },
  { x: 33.8, phase: 7.5, amp: 1.3, opacity: 0.55 },
]

export function TopoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      className={cn("h-7 w-7 shrink-0", className)}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="topo-mark-clip">
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} />
        </clipPath>
      </defs>
      <ellipse cx={CX} cy={CY} rx={RX} ry={RY} className="fill-primary" />
      <g
        clipPath="url(#topo-mark-clip)"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinejoin="round"
        className="text-primary-foreground"
      >
        {CONTOURS.map((c, i) => (
          <path key={i} d={contour(c.x, c.phase, c.amp)} opacity={c.opacity} />
        ))}
      </g>
    </svg>
  )
}
