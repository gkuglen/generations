import Link from "next/link"
import { cn } from "@/lib/utils"
import { site } from "@/lib/content"
import { TopoMark } from "@/components/topo-mark"

export function Wordmark({
  className,
  href = "/",
}: {
  className?: string
  href?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        className,
      )}
      aria-label={`${site.projectName} — home`}
    >
      <TopoMark />
      <span className="font-serif text-lg font-semibold leading-none tracking-tight text-foreground">
        {site.projectName}
      </span>
    </Link>
  )
}
