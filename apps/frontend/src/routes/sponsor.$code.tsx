import { SponsorInviteLandingPage } from '@/components/Referral/SponsorInviteLanding.page'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/sponsor/$code')({
  component: RouteComponent,
})

function RouteComponent() {
  const { code } = Route.useParams()
  return <SponsorInviteLandingPage code={code} />
}
