import type { Metadata } from "next"
import { GuidedStory } from "@/components/guided-story"

export const metadata: Metadata = {
  title: "Guided Story — Generations in Color",
  description:
    "A presentation-style walkthrough of the Generations in Color proposal, in a recommended sequence.",
}

export default function StoryPage() {
  return (
    <main id="main">
      <GuidedStory />
    </main>
  )
}
