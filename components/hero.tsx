"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, PlayCircle } from "lucide-react"
import { site, heroImage } from "@/lib/content"

export function Hero() {
  const reduce = useReducedMotion()

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-20">
        <div className="max-w-xl">
          <motion.p
            {...rise(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            A proposal for {site.location}
          </motion.p>

          <motion.h1
            {...rise(0.06)}
            className="text-balance font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {site.projectName}
          </motion.h1>

          <motion.p
            {...rise(0.12)}
            className="mt-4 text-pretty text-xl font-medium text-foreground/90 sm:text-2xl"
          >
            {site.tagline}
          </motion.p>

          <motion.p
            {...rise(0.18)}
            className="mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
          >
            {site.intro}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/proposal"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Explore the Proposal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/story"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              View the Guided Story
            </Link>
          </motion.div>

          <motion.p
            {...rise(0.3)}
            className="mt-6 text-sm italic text-muted-foreground"
          >
            {site.primaryMessage}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-muted shadow-xl sm:aspect-[5/5]">
            <Image
              src={heroImage.src || "/placeholder.svg"}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 -z-10 h-24 w-24 rounded-full bg-accent/25 blur-xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-4 -z-10 h-28 w-28 rounded-full bg-primary/20 blur-xl"
          />
        </motion.div>
      </div>
    </section>
  )
}
