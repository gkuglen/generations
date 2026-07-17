"use client"

import Image from "next/image"
import Link from "next/link"
import { Printer, ArrowLeft } from "lucide-react"
import {
  site,
  idea,
  philosophy,
  why,
  pillars,
  mentors,
  workshops,
  knowledge,
  journey,
  network,
  benefits,
  success,
  companion,
  dashboard,
  pilot,
  timeline,
  timelineNote,
  precedents,
  precedentsIntro,
  partners,
  partnershipsLabel,
  partnershipsNote,
  sponsors,
  alignment,
  vision,
  approval,
  heroImage,
} from "@/lib/content"

function PageFooter({ label }: { label: string }) {
  return (
    <div className="mt-10 hidden items-center justify-between border-t border-neutral-300 pt-3 text-xs text-neutral-500 print:flex">
      <span>
        {site.projectName} — {label}
      </span>
      <span>
        Page <span className="print-page-number" />
      </span>
    </div>
  )
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
      {children}
    </p>
  )
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-2xl font-semibold text-neutral-900">
      {children}
    </h2>
  )
}

export function PrintProposal() {
  return (
    <div className="print-root mx-auto max-w-3xl bg-white text-neutral-900">
      {/* Screen-only toolbar */}
      <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-neutral-200 bg-white/95 px-5 py-3 backdrop-blur sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Link>
        <div className="text-center text-sm text-neutral-600">
          Print-friendly proposal · Use Letter size, margins Default, background
          graphics on
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print / Save as PDF
        </button>
      </div>

      <div className="px-6 py-10 sm:px-10">
        {/* ---------- Title page ---------- */}
        <section className="print-page print-title-page print-avoid-break flex min-h-[9in] flex-col justify-between">
          <div>
            <Kicker>A proposal for {site.location}</Kicker>
            <h1 className="mt-6 font-serif text-5xl font-semibold leading-tight text-neutral-900">
              {site.projectName}
            </h1>
            <p className="mt-4 text-2xl font-medium text-neutral-700">
              {site.tagline}
            </p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-600">
              {site.intro}
            </p>
          </div>

          <div className="relative my-8 aspect-[16/9] w-full overflow-hidden rounded-xl border border-neutral-300 bg-neutral-100">
            <Image
              src={heroImage.src || "/placeholder.svg"}
              alt={heroImage.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="font-serif text-xl font-semibold text-neutral-900">
              {site.primaryMessage}
            </p>
            <p className="mt-2 text-base italic text-neutral-600">
              {site.secondaryMessage}
            </p>
            <p className="mt-6 border-t border-neutral-300 pt-4 text-sm text-neutral-500">
              Presented to the {site.presentedTo}. {site.provisionalNameNote}
            </p>
          </div>
        </section>

        {/* ---------- 01 The Idea ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>Discover — 01 · The Idea</Kicker>
            <H2>{idea.heading}</H2>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              {idea.lead}
            </p>
            <p className="mt-3 text-base leading-relaxed text-neutral-700">
              {idea.body}
            </p>
            <p className="mt-4 text-sm font-semibold text-neutral-900">
              {idea.transforms.title}
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-neutral-700">
              {idea.transforms.items.map((i) => (
                <li key={i}>• {i}</li>
              ))}
            </ul>
            <p className="mt-4 border-l-2 border-neutral-400 pl-4 font-serif text-lg font-semibold text-neutral-900">
              {idea.differentiator.statement}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {idea.differentiator.body}
            </p>
          </div>
          <PageFooter label="The Idea" />
        </section>

        {/* ---------- 02 Philosophy + 03 Why ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>02 · Guiding Philosophy</Kicker>
            <H2>{philosophy.heading}</H2>
            <p className="mt-3 border-l-2 border-neutral-400 pl-4 font-serif text-lg font-semibold text-neutral-900">
              {philosophy.statement}
            </p>
            <div className="mt-4 space-y-3">
              {philosophy.beliefs.map((b) => (
                <div key={b.title}>
                  <h3 className="font-serif text-base font-semibold text-neutral-900">
                    {b.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {b.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="print-avoid-break mt-8">
            <Kicker>03 · Why It Matters</Kicker>
            <H2>{why.heading}</H2>
            <div className="mt-4 space-y-3">
              {why.columns.map((c) => (
                <div key={c.title}>
                  <h3 className="font-serif text-base font-semibold text-neutral-900">
                    {c.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {c.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm italic text-neutral-600">{why.note}</p>
          </div>
          <PageFooter label="Philosophy & Why It Matters" />
        </section>

        {/* ---------- 04 Pillars + 05 Mentors ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>04 · Four Program Pillars</Kicker>
            <H2>{pillars.heading}</H2>
            <p className="mt-3 text-base leading-relaxed text-neutral-700">
              {pillars.lead}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
              {pillars.items.map((p) => (
                <div key={p.id}>
                  <h3 className="font-serif text-base font-semibold text-neutral-900">
                    {p.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="print-avoid-break mt-8">
            <Kicker>Learn — 05 · Community Art Mentors</Kicker>
            <H2>{mentors.heading}</H2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {mentors.lead}
            </p>
            <p className="mt-3 border-l-2 border-neutral-400 pl-4 font-serif text-lg font-semibold text-neutral-900">
              {mentors.principle}
            </p>
            <p className="mt-3 text-sm font-semibold text-neutral-900">
              Mentors provide:
            </p>
            <ul className="mt-1 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-neutral-700">
              {mentors.provides.map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {mentors.outcome}
            </p>
          </div>
          <PageFooter label="Pillars & Mentors" />
        </section>

        {/* ---------- 06 Workshops + 07 Knowledge ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>06 · Community Workshops</Kicker>
            <H2>{workshops.heading}</H2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {workshops.lead}
            </p>
            <p className="mt-3 text-sm text-neutral-700">
              <span className="font-semibold text-neutral-900">Open to:</span>{" "}
              {workshops.openTo.join(", ")}
            </p>
            <p className="mt-3 text-sm font-semibold text-neutral-900">
              Suggested topics:
            </p>
            <ul className="mt-1 grid grid-cols-3 gap-x-6 gap-y-1 text-sm text-neutral-700">
              {workshops.topics.map((t) => (
                <li key={t}>• {t}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm italic text-neutral-600">
              {workshops.note}
            </p>
          </div>

          <div className="print-avoid-break mt-8">
            <Kicker>07 · Knowledge Sharing</Kicker>
            <H2>{knowledge.heading}</H2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {knowledge.lead}
            </p>
            <p className="mt-3 text-sm font-semibold text-neutral-900">
              Each artwork records:
            </p>
            <ul className="mt-1 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-neutral-700">
              {knowledge.records.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {knowledge.outcome}
            </p>
          </div>
          <PageFooter label="Workshops & Knowledge Sharing" />
        </section>

        {/* ---------- 08 How Teams Work Together ---------- */}
        <section className="print-page">
          <Kicker>Collaborate — 08 · How Teams Work Together</Kicker>
          <H2>The program journey, in seven stages.</H2>
          <ol className="mt-5 space-y-4">
            {journey.map((s, i) => (
              <li key={s.id} className="print-avoid-break">
                <h3 className="font-serif text-base font-semibold text-neutral-900">
                  {i + 1}. {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-700">
                  {s.what}
                </p>
                <p className="text-sm text-neutral-500">
                  <span className="font-medium text-neutral-700">Who:</span>{" "}
                  {s.who}{" "}
                  <span className="font-medium text-neutral-700">Outcome:</span>{" "}
                  {s.outcome}
                </p>
              </li>
            ))}
          </ol>
          <PageFooter label="How Teams Work Together" />
        </section>

        {/* ---------- 09 Benefits + 10 Pilot ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>09 · Community Benefits</Kicker>
            <H2>Benefits for everyone who takes part.</H2>
            <div className="mt-4 space-y-4">
              {benefits.map((b) => (
                <div key={b.id} className="print-avoid-break">
                  <h3 className="font-serif text-base font-semibold text-neutral-900">
                    {b.label}
                  </h3>
                  <p className="text-sm italic text-neutral-600">{b.headline}</p>
                  <ul className="mt-1 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-neutral-700">
                    {b.items.map((i) => (
                      <li key={i}>• {i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="print-avoid-break mt-8">
            <Kicker>Create — 10 · The Pilot Program</Kicker>
            <H2>{pilot.heading}</H2>
            <dl className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
              {pilot.assumptions.map((a) => (
                <div
                  key={a.label}
                  className="flex justify-between gap-4 border-b border-neutral-200 py-1"
                >
                  <dt className="text-neutral-600">{a.label}</dt>
                  <dd className="text-right font-medium text-neutral-900">
                    {a.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm italic text-neutral-600">
              Preliminary values. {pilot.disclaimer}
            </p>
          </div>
          <PageFooter label="Benefits & Pilot Program" />
        </section>

        {/* ---------- 11 Precedents ---------- */}
        <section className="print-page">
          <Kicker>11 · Inspiration & Precedents</Kicker>
          <H2>Utility box mural programs in other cities.</H2>
          <p className="mt-3 font-serif text-lg font-semibold text-neutral-900">
            {precedentsIntro}
          </p>
          <div className="mt-5 space-y-5">
            {precedents.map((p, i) => (
              <div
                key={i}
                className="print-avoid-break flex gap-4 border-b border-neutral-200 pb-4"
              >
                <div className="relative aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-md border border-neutral-300 bg-neutral-100">
                  <Image
                    src={p.image || "/placeholder.svg"}
                    alt={p.imageAlt}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    {p.city}
                  </p>
                  <h3 className="font-serif text-base font-semibold text-neutral-900">
                    {p.programName}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {p.goal}
                  </p>
                  <p className="text-sm text-neutral-600">{p.lesson}</p>
                </div>
              </div>
            ))}
          </div>
          <PageFooter label="Inspiration & Precedents" />
        </section>

        {/* ---------- 12 Timeline + 13 Community Knowledge Network ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>12 · Timeline</Kicker>
            <H2>A phased path.</H2>
            <ol className="mt-4 space-y-1.5 text-sm text-neutral-700">
              {timeline.map((p) => (
                <li key={p.number} className="flex gap-3">
                  <span className="font-mono text-neutral-500">{p.number}.</span>
                  <span>
                    {p.title}{" "}
                    <span className="text-neutral-500">({p.duration})</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm italic text-neutral-600">{timelineNote}</p>
          </div>

          <div className="print-avoid-break mt-8">
            <Kicker>Grow — 13 · Community Knowledge Network</Kicker>
            <H2>{network.heading}</H2>
            <p className="mt-3 text-base leading-relaxed text-neutral-700">
              {network.lead}
            </p>
            <p className="mt-3 text-sm font-semibold text-neutral-900">
              Each artwork connects:
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-neutral-700">
              {network.nodes.map((n) => (
                <li key={n}>• {n}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm italic text-neutral-600">{network.note}</p>
          </div>
          <PageFooter label="Timeline & Knowledge Network" />
        </section>

        {/* ---------- 14 Companion + 15 Measuring Community ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>14 · Digital Companion</Kicker>
            <H2>{companion.heading}</H2>
            <p className="text-sm font-medium text-neutral-500">
              {companion.futureLabel}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {companion.lead}
            </p>
            <p className="mt-3 text-sm font-semibold text-neutral-900">
              {companion.experienceIntro}
            </p>
            <ul className="mt-1 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-neutral-700">
              {companion.experienceItems.map((i) => (
                <li key={i}>• {i}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              <span className="font-semibold text-neutral-900">
                {companion.archive.title}.
              </span>{" "}
              {companion.archive.body}
            </p>
          </div>

          <div className="print-avoid-break mt-8">
            <Kicker>15 · Measuring Community</Kicker>
            <H2>Measure relationships, not just artwork.</H2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {success.intro}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-neutral-900">
                  {success.outputs.title}
                </h3>
                <ul className="mt-1 space-y-0.5 text-sm text-neutral-700">
                  {success.outputs.items.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-neutral-900">
                  {success.relationships.title}
                </h3>
                <ul className="mt-1 space-y-0.5 text-sm text-neutral-700">
                  {success.relationships.items.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-3 text-sm italic text-neutral-600">{success.note}</p>
          </div>
          <PageFooter label="Digital Companion & Measuring Community" />
        </section>

        {/* ---------- 16 Dashboard + 17 Partners & Sponsors ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>16 · Community Dashboard</Kicker>
            <H2>{dashboard.heading}</H2>
            <p className="text-sm font-medium text-neutral-500">
              {dashboard.futureLabel}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {dashboard.lead}
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
              {dashboard.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-md border border-neutral-200 p-3"
                >
                  <dt className="text-neutral-600">{s.label}</dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-neutral-900">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm italic text-neutral-600">
              {dashboard.disclaimer}
            </p>
          </div>

          <div className="print-avoid-break mt-8">
            <Kicker>17 · Partners & Sponsors</Kicker>
            <H2>{partnershipsLabel}</H2>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-700">
              {partners.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm italic text-neutral-600">
              {partnershipsNote}
            </p>
            <h3 className="mt-4 font-serif text-base font-semibold text-neutral-900">
              {sponsors.heading}
            </h3>
            <p className="text-sm leading-relaxed text-neutral-700">
              {sponsors.body}
            </p>
          </div>
          <PageFooter label="Dashboard, Partners & Sponsors" />
        </section>

        {/* ---------- 18 Commission Alignment ---------- */}
        <section className="print-page">
          <Kicker>18 · Commission Alignment</Kicker>
          <H2>{alignment.heading}</H2>
          <p className="mt-3 text-base leading-relaxed text-neutral-700">
            {alignment.lead}
          </p>
          <div className="mt-5 space-y-3">
            {alignment.items.map((item) => (
              <div key={item.priority} className="print-avoid-break">
                <h3 className="font-serif text-base font-semibold text-neutral-900">
                  {item.priority}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-700">
                  {item.how}
                </p>
              </div>
            ))}
          </div>
          <PageFooter label="Commission Alignment" />
        </section>

        {/* ---------- 19 Vision + 20 Approval ---------- */}
        <section className="print-page">
          <div className="print-avoid-break">
            <Kicker>19 · Long-Term Vision</Kicker>
            <H2>{vision.heading}</H2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {vision.lead}
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-neutral-700">
              {vision.forms.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>

          <div className="print-avoid-break mt-8">
            <Kicker>20 · Approval & Next Steps</Kicker>
            <H2>{approval.heading}</H2>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              {approval.lead}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-neutral-700">
              {approval.guidance.map((g) => (
                <li key={g}>• {g}</li>
              ))}
            </ul>
            <p className="mt-6 border-l-2 border-neutral-400 pl-4 font-serif text-xl font-semibold leading-snug text-neutral-900">
              {approval.callToAction}
            </p>
          </div>
          <PageFooter label="Vision & Approval" />
        </section>
      </div>
    </div>
  )
}
