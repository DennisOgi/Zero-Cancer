import { Badge } from '@/components/shared/ui/badge'
import { Button } from '@/components/shared/ui/button'
import { lookupReferral } from '@/services/agent-network.service'
import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { HeartHandshake, Loader2, MapPin, ShieldCheck, Users } from 'lucide-react'

/** Donor/sponsor invite from facility staff — kept separate from the patient /r/<code> link. */
export function SponsorInviteLandingPage({ code }: { code: string }) {
  const normalized = code.trim().toUpperCase()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['referral-lookup', normalized],
    queryFn: () => lookupReferral(normalized),
    enabled: normalized.length > 2,
    retry: false,
  })
  const meta = (data as any)?.data as
    | { referrerName?: string; boundCenter?: { centerName?: string; lga?: string; state?: string } | null }
    | undefined

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (isError || !meta) {
    return (
      <div className="mx-auto max-w-lg space-y-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Invite not found</h1>
        <p className="text-muted-foreground">
          This sponsor link is invalid or expired. You can still become a donor
          and fund cancer screening on ZeroCancer.
        </p>
        <Button asChild>
          <Link to="/sign-up/donor">Become a donor</Link>
        </Button>
      </div>
    )
  }

  const inviter = meta.referrerName || 'A health worker'
  const center = meta.boundCenter

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-sm font-semibold tracking-wide text-pink-800">
          ZeroCancer
        </Link>
        <Link to="/login" className="text-sm text-muted-foreground hover:text-slate-900">
          Already have an account?
        </Link>
      </div>

      <div className="space-y-3">
        <Badge className="bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
          Sponsor invite
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {inviter} invites you to sponsor cancer screening
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Help women and men who cannot afford screening get checked early. As a
          ZeroCancer sponsor you fund screenings, choose who and where your
          support reaches, and see the impact.
        </p>
        {center?.centerName ? (
          <p className="flex items-center gap-1 text-sm text-slate-600">
            <MapPin className="h-4 w-4" />
            {inviter} works at{' '}
            <span className="font-medium text-slate-900">{center.centerName}</span>
            {center.lga || center.state
              ? ` (${[center.lga, center.state].filter(Boolean).join(', ')})`
              : ''}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: HeartHandshake,
            title: 'Fund screenings',
            body: 'Sponsor one patient or a whole community campaign.',
          },
          {
            icon: Users,
            title: 'Choose who you reach',
            body: 'Target by state, area, age or a group you care about.',
          },
          {
            icon: ShieldCheck,
            title: 'See the impact',
            body: 'Track how your funds are used and who got screened.',
          },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-xl border bg-white p-4">
            <Icon className="mb-2 h-5 w-5 text-pink-700" />
            <p className="font-semibold">{title}</p>
            <p className="text-sm text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg" className="bg-pink-700 hover:bg-pink-800">
          <Link to="/sign-up/donor" search={{ sponsor: normalized }}>
            Become a sponsor
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/login">I already have a donor account</Link>
        </Button>
      </div>
    </div>
  )
}
