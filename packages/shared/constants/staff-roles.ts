/** Facility clinical / admin roles. Doctor is listed first for invite UX. */
export const STAFF_ROLES = ["DOCTOR", "NURSE", "ADMIN", "STAFF"] as const

export type TStaffRole = (typeof STAFF_ROLES)[number]

/** Default when inviting clinical team members. */
export const DEFAULT_STAFF_INVITE_ROLE: TStaffRole = "DOCTOR"

export const STAFF_ROLE_LABEL: Record<TStaffRole, string> = {
  DOCTOR: "Doctor",
  NURSE: "Nurse",
  ADMIN: "Facility admin",
  STAFF: "Staff",
}

/** Invite dropdown order: Doctors first, then Nurses. */
export const STAFF_INVITE_ROLE_ORDER: TStaffRole[] = [
  "DOCTOR",
  "NURSE",
  "ADMIN",
  "STAFF",
]

export function normalizeStaffRoleValue(role?: string | null): TStaffRole {
  const value = String(role || "")
    .trim()
    .toUpperCase()
  if (value === "ADMIN") return "ADMIN"
  if (value === "DOCTOR") return "DOCTOR"
  if (value === "NURSE") return "NURSE"
  if (value === "STAFF") return "STAFF"
  // Unknown / empty → Staff (never invent ADMIN)
  return "STAFF"
}

/** Doctors and nurses share the clinical screening / referral path. */
export function isClinicalStaffRole(role?: string | null) {
  const value = normalizeStaffRoleValue(role)
  return value === "DOCTOR" || value === "NURSE"
}

export function staffRoleLabel(role?: string | null) {
  return STAFF_ROLE_LABEL[normalizeStaffRoleValue(role)]
}

/** Titles staff often type into their name; the role label replaces them. */
const NAME_TITLES = /^(dr|doctor|nurse|nrs|sister|sr|matron|mr|mrs|ms|miss|prof|professor|pharm|rev)\.?$/i

/**
 * Patient-facing inviter label: role, then the name without any title,
 * e.g. "Nurse Ruth Ade", "Doctor Sam Okpdhi" ("Dr Chima" as a nurse → "Nurse Chima").
 * Falls back to role alone or a generic title when the name is missing.
 */
export function formatClinicalInviterLabel(
  role?: string | null,
  fullName?: string | null,
) {
  const normalized = normalizeStaffRoleValue(role)
  const words = String(fullName || "").trim().split(/\s+/).filter(Boolean)
  while (words.length && NAME_TITLES.test(words[0])) words.shift()
  const name = words.join(" ")

  if (normalized === "DOCTOR") {
    return name ? `Doctor ${name}` : "a doctor"
  }
  if (normalized === "NURSE") {
    return name ? `Nurse ${name}` : "a nurse"
  }
  if (normalized === "ADMIN") {
    return name
      ? `${name} (facility admin)`
      : "a facility admin"
  }
  return name || "a health facility staff member"
}

/** Canonical invite / WhatsApp share line; only the sender name changes. */
export function formatJoinInviteShareMessage(opts: {
  senderName: string
  shareUrl?: string | null
}) {
  const name = String(opts.senderName || "").trim() || "Someone"
  const line = `${name} invites you to join Zerocancer Africa to help WHO eliminate cervical cancer from the world by 2030.`
  const url = String(opts.shareUrl || "").trim()
  return url ? `${line}\n\n${url}` : line
}

/** WhatsApp / copy-paste share line for a staff patient referral link. */
export function formatStaffReferralShareMessage(opts: {
  role?: string | null
  fullName?: string | null
  referralCode: string
  shareUrl: string
  centerName?: string | null
}) {
  const who =
    String(opts.fullName || "").trim() ||
    formatClinicalInviterLabel(opts.role, opts.fullName)
  return formatJoinInviteShareMessage({
    senderName: who,
    shareUrl: opts.shareUrl,
  })
}

/** WhatsApp / copy-paste share line for a facility /c/{id} invite. */
export function formatFacilityInviteShareMessage(opts: {
  centerName: string
  shareUrl: string
}) {
  return formatJoinInviteShareMessage({
    senderName: opts.centerName.trim() || "Our health facility",
    shareUrl: opts.shareUrl,
  })
}
