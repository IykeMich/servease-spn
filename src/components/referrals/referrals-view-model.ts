import { formatDateLong, getInitials } from "@/lib/spn-format"
import type { SpnApiReferralInvitee } from "@/type/spn-api"
import type { ReferralItem, ReferralStatus } from "@/components/referrals/referrals-mocks"

const statusLabels: Record<SpnApiReferralInvitee["status"], ReferralStatus> = {
  pending: "Pending",
  qualifying: "Qualifying",
  rewarded: "Rewarded",
}

export function toReferralItem(invitee: SpnApiReferralInvitee): ReferralItem {
  return {
    id: invitee.referralId,
    initials: getInitials(invitee.name),
    name: invitee.name,
    dateLabel: formatDateLong(invitee.date),
    jobsLabel: invitee.status === "pending" ? "Not yet registered" : `${invitee.jobsCompleted} Jobs Completed`,
    status: statusLabels[invitee.status],
  }
}
