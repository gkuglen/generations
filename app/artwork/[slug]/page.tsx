import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArtworkStory } from "@/components/artwork-story"
import { artworkSample, site } from "@/lib/content"

export const metadata: Metadata = {
  title: `${artworkSample.title} — ${site.projectName}`,
  description: `The story behind ${artworkSample.title}, a collaborative mural at ${artworkSample.location} in ${artworkSample.neighborhood}.`,
}

export function generateStaticParams() {
  return [{ slug: artworkSample.slug }]
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  if (slug !== artworkSample.slug) {
    notFound()
  }

  return <ArtworkStory />
}
