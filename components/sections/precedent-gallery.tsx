import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { precedents, precedentsIntro, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "inspiration")!

export function PrecedentGallery() {
  return (
    <div>
      <SectionHeading
        number={meta.number}
        kicker={meta.kicker}
        title="Utility box mural programs in other cities."
      />
      <p className="mt-6 max-w-2xl text-balance font-serif text-xl font-semibold leading-snug text-foreground sm:text-2xl">
        {precedentsIntro}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {precedents.map((p, i) => (
          <article
            key={i}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
          >
            <div className="relative aspect-[4/3] w-full bg-muted">
              <Image
                src={p.image || "/placeholder.svg"}
                alt={p.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                {p.city}
              </p>
              <h3 className="mt-1 font-serif text-lg font-semibold text-foreground">
                {p.programName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.goal}
              </p>
              <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <div>
                  <dt className="font-medium text-foreground">Scale</dt>
                  <dd className="text-muted-foreground">{p.scale}</dd>
                </div>
                <div>
                  <dt className="font-medium text-foreground">Takeaway</dt>
                  <dd className="text-muted-foreground">{p.lesson}</dd>
                </div>
              </dl>
              <a
                href={p.sourceUrl}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {p.sourceLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
