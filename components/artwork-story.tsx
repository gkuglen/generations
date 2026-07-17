import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, MapPin, Users, HeartHandshake, Footprints } from "lucide-react"
import { Wordmark } from "@/components/wordmark"
import { artworkSample as art } from "@/lib/content"

export function ArtworkStory() {
  return (
    <main className="min-h-dvh bg-background pb-20">
      {/* demo banner */}
      <div className="bg-foreground px-5 py-2 text-center text-xs text-background sm:px-8">
        {art.demoNote}
      </div>

      <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Wordmark />
        <Link
          href="/proposal#companion"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to proposal
        </Link>
      </header>

      <article className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        {/* featured image */}
        <div className="relative mt-2 aspect-[3/2] w-full overflow-hidden rounded-3xl border border-border bg-muted">
          <Image
            src={art.featuredImage || "/placeholder.svg"}
            alt={art.featuredAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="mt-6">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            {art.location} · {art.neighborhood} · {art.year}
          </p>
          <h1 className="mt-2 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            {art.title}
          </h1>
        </div>

        {/* artist statement */}
        <blockquote className="mt-8 border-l-2 border-primary pl-5 text-pretty font-serif text-xl font-medium leading-snug text-foreground sm:text-2xl">
          {art.statement}
        </blockquote>

        {/* creators */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {[art.artist, art.youth].map((person) => (
            <div key={person.role} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {person.role}
              </p>
              <h2 className="mt-2 font-serif text-lg font-semibold text-foreground">
                {person.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {person.bio}
              </p>
            </div>
          ))}
        </div>

        {/* why + neighborhood story */}
        <section className="mt-10 space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              Why this mural was created
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-foreground/90">
              {art.why}
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              The neighborhood story
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-foreground/90">
              {art.neighborhoodStory}
            </p>
          </div>
        </section>

        {/* process */}
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            The creative process
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {art.process.map((p) => (
              <figure key={p.src} className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[4/3] w-full bg-muted">
                  <Image
                    src={p.src || "/placeholder.svg"}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 384px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* partners, volunteers, sponsor */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-primary">
              <Users className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-serif text-base font-semibold text-foreground">
                Community partners
              </h2>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-foreground/90">
              {art.partners.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-primary">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-serif text-base font-semibold text-foreground">
                Volunteer recognition
              </h2>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-foreground/90">
              {art.volunteers.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* sponsor */}
        <div className="mt-4 rounded-2xl border border-border bg-secondary/40 p-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            {art.sponsor.prefix}
          </p>
          <p className="mt-1.5 font-serif text-lg font-semibold text-foreground">
            {art.sponsor.name}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{art.sponsor.line}</p>
        </div>

        {/* nearby / walking tour */}
        <section className="mt-10">
          <div className="flex items-center gap-2 text-primary">
            <Footprints className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              Nearby murals & walking tour
            </h2>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {art.nearby.map((n) => (
              <li
                key={n.title}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <p className="font-serif text-base font-semibold text-foreground">
                  {n.title}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {n.location}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <div className="mt-12 rounded-3xl border border-border bg-card p-8 text-center">
          <h2 className="text-balance font-serif text-2xl font-semibold text-foreground">
            Want to take part in a future project?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            This is a sample of the story page that could live behind each mural&apos;s QR code — a
            permanent home for the people, process, and relationships behind the artwork.
          </p>
          <Link
            href="/proposal"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Explore the full proposal
          </Link>
        </div>
      </article>
    </main>
  )
}
