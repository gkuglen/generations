import { MainNavigation } from "@/components/main-navigation"
import { Hero } from "@/components/hero"
import { ProposalOverview } from "@/components/proposal-overview"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div className="min-h-dvh paper-texture">
      <MainNavigation />
      <main id="main">
        <Hero />
        <ProposalOverview />
      </main>
      <SiteFooter />
    </div>
  )
}
