import { Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * A subtle pill that connects a section to an Arts Commission priority.
 * Intentionally understated so it supports the content rather than shouting.
 */
export function PriorityBadge({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-medium text-primary",
        className,
      )}
    >
      <Sparkles className="h-3 w-3" aria-hidden="true" />
      {label}
    </span>
  )
}
