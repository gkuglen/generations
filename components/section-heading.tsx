import { cn } from "@/lib/utils"

export function SectionHeading({
  number,
  kicker,
  title,
  className,
}: {
  number?: string
  kicker?: string
  title: string
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="mb-3 flex items-center gap-3 text-sm font-medium text-primary">
        {number && (
          <span className="font-mono tabular-nums text-muted-foreground">
            {number}
          </span>
        )}
        {kicker && (
          <>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-border"
            />
            <span className="uppercase tracking-[0.14em]">{kicker}</span>
          </>
        )}
      </div>
      <h2 className="text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}
