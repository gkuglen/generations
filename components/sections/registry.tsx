import type { SectionId } from "@/lib/content"
import { IdeaSection } from "@/components/sections/idea-section"
import { PhilosophySection } from "@/components/sections/philosophy-section"
import { WhySection } from "@/components/sections/why-section"
import { PillarsSection } from "@/components/sections/pillars-section"
import { CommunityMentors } from "@/components/sections/community-mentors"
import { CommunityWorkshops } from "@/components/sections/community-workshops"
import { KnowledgeSharing } from "@/components/sections/knowledge-sharing"
import { ProgramJourney } from "@/components/sections/program-journey"
import { ImpactAudienceSelector } from "@/components/sections/impact-audience-selector"
import { PilotOverview } from "@/components/sections/pilot-overview"
import { PrecedentGallery } from "@/components/sections/precedent-gallery"
import { ProgramTimeline } from "@/components/sections/program-timeline"
import { CommunityNetwork } from "@/components/sections/community-network"
import { DigitalCompanion } from "@/components/sections/digital-companion"
import { SuccessMeasures } from "@/components/sections/success-measures"
import { CommunityDashboard } from "@/components/sections/community-dashboard"
import { PartnershipMap } from "@/components/sections/partnership-map"
import { CommissionAlignment } from "@/components/sections/commission-alignment"
import { LongTermVision } from "@/components/sections/long-term-vision"
import { ApprovalRequest } from "@/components/sections/approval-request"

export const sectionComponents: Record<SectionId, React.ComponentType> = {
  idea: IdeaSection,
  philosophy: PhilosophySection,
  why: WhySection,
  pillars: PillarsSection,
  mentors: CommunityMentors,
  workshops: CommunityWorkshops,
  knowledge: KnowledgeSharing,
  how: ProgramJourney,
  benefits: ImpactAudienceSelector,
  pilot: PilotOverview,
  inspiration: PrecedentGallery,
  timeline: ProgramTimeline,
  network: CommunityNetwork,
  companion: DigitalCompanion,
  success: SuccessMeasures,
  dashboard: CommunityDashboard,
  partnerships: PartnershipMap,
  alignment: CommissionAlignment,
  vision: LongTermVision,
  approval: ApprovalRequest,
}
