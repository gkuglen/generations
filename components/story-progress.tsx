"use client"

import { cn } from "@/lib/utils"

export function StoryProgress({
  labels,
  current,
  onSelect,
}: {
  labels: string[]
  current: number
  onSelect: (index: number) => void
}) {
  const total = labels.length
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-xs tabular-nums text-muted-foreground">
        {String(current + 1).padStart(2, "0")}
        <span className="mx-1 opacity-50">/</span>
        {String(total).padStart(2, "0")}
      </span>
      <ul
        className="flex flex-1 items-center gap-1.5"
        aria-label="Presentation progress"
      >
        {labels.map((label, i) => {
          const done = i <= current
          return (
            <li key={label + i} className="flex-1">
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-label={`Go to slide ${i + 1}: ${label}`}
                aria-current={i === current ? "true" : undefined}
                className="group flex w-full items-center py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span
                  className={cn(
                    "h-1 w-full rounded-full transition-colors",
                    done ? "bg-primary" : "bg-border group-hover:bg-primary/40",
                  )}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
