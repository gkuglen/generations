import Link from "next/link"
import { site } from "@/lib/content"

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-border/70 bg-secondary/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-md">
          <p className="font-serif text-lg font-semibold text-foreground">
            {site.projectName}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {site.tagline} · A proposal for {site.location}, presented to the{" "}
            {site.presentedTo}.
          </p>
          <p className="mt-2 text-xs italic text-muted-foreground">
            {site.provisionalNameNote}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground">
            Overview
          </Link>
          <Link href="/proposal" className="text-muted-foreground hover:text-foreground">
            Explore
          </Link>
          <Link href="/story" className="text-muted-foreground hover:text-foreground">
            Guided Story
          </Link>
          <Link href="/print" className="text-muted-foreground hover:text-foreground">
            Print / PDF
          </Link>
        </nav>
      </div>
    </footer>
  )
}
