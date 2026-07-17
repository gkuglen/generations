import type { Metadata } from "next"
import { PrintProposal } from "@/components/print-proposal"

export const metadata: Metadata = {
  title: "Print Proposal — Generations in Color",
  description:
    "A print-friendly version of the Generations in Color proposal, ready to export to PDF.",
}

export default function PrintPage() {
  return (
    <main id="main" className="min-h-dvh bg-white">
      <PrintProposal />
    </main>
  )
}
