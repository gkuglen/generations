import { FileText } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { knowledge, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "knowledge")!

export function KnowledgeSharing() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={knowledge.heading} />

      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {knowledge.lead}
      </p>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-2.5 border-b border-border bg-secondary/40 px-6 py-4">
          <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Each artwork records
          </h3>
        </div>
        <ul className="divide-y divide-border">
          {knowledge.records.map((record, i) => (
            <li
              key={record}
              className="flex items-center gap-4 px-6 py-3.5 text-base text-foreground/90"
            >
              <span className="font-mono text-xs tabular-nums text-muted-foreground/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              {record}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
        {knowledge.outcome}
      </p>
    </div>
  )
}
