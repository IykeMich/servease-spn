import { useContext, useState } from "react"
import { Bell, CheckCircle, Clock, Copy, Diamond, Menu, Share2 } from "lucide-react"
import { DashboardLayout, DashboardLayoutContext } from "@/layouts/DashboardLayout"
import { TopNav } from "@/components/dashboard/TopNav"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { SpnOverviewDevStateSwitcher } from "@/components/spn-overview/spn-overview-dev-state-switcher"
import type { SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"
import { cn } from "@/lib/utils"
import { dashboardTokens } from "@/lib/dashboard-tokens"

const CARD_SHADOW = dashboardTokens.shadows.card

/* ===============================
   DESKTOP COMPONENTS (unchanged)
   =============================== */

function DesktopReferralProgramCard() {
  return (
    <section
      className="flex h-[110px] w-full max-w-[480px] items-center justify-between rounded-[18px] bg-gradient-to-br from-[#28682f] via-[#0d5e38] to-[#0c4f31] px-6 py-4 shadow-[0px_5px_20px_0px_rgba(0,0,0,0.08)]"
    >
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#c9e5d2]">
          Your Referral Program:
        </p>
        <p className="mt-1 truncate text-[22px] font-black leading-none text-white">SPN-ABC12</p>
      </div>
      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[12px] border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
        >
          <Copy className="size-4" />
        </button>
        <button
          type="button"
          className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[12px] bg-[#f4c34a] text-[#0b7a5f] transition hover:bg-[#e2bd44]"
        >
          <Share2 className="size-4" />
        </button>
      </div>
    </section>
  )
}

function DesktopReferralProgressCard() {
  return (
    <section
      className={`flex h-[110px] w-full max-w-[480px] flex-col justify-center rounded-[18px] bg-white px-6 py-4 shadow-[${CARD_SHADOW}]`}
    >
      <p className="text-[14px] font-bold text-[#333]">5 Referrals Made</p>
      <p className="mt-1 text-[12px] text-[#333]">
        15 more to unlock <span className="font-bold">₦50,000</span>
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <DesktopProgressSegment label="5" active />
        <DesktopProgressSegment label="20" />
        <DesktopProgressSegment diamond label="50" />
      </div>
    </section>
  )
}

function DesktopProgressSegment({
  active = false,
  diamond = false,
  label,
}: {
  active?: boolean
  diamond?: boolean
  label: string
}) {
  return (
    <div>
      <div
        className={`h-[10px] w-full rounded-[10px] ${active ? "bg-[#0b7a5f]" : "bg-[rgba(11,122,95,0.3)]"}`}
      />
      <div className="mt-[4px] flex items-center gap-[2px] text-[11px] font-semibold text-[rgba(51,51,51,0.6)]">
        {diamond ? (
          <svg
            className="h-[11px] w-[11px] text-[#7b857e]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2L2 12L12 22L22 12L12 2Z" />
          </svg>
        ) : null}
        <span>{label}</span>
      </div>
    </div>
  )
}

const desktopReferralsList = [
  {
    id: 1,
    initials: "TA",
    name: "Tunde Ajayi",
    date: "24 June 2026",
    jobs: "12 Jobs Completed",
    status: "Rewarded",
  },
  {
    id: 2,
    initials: "CO",
    name: "Chiamaka Obi",
    date: "20 June 2026",
    jobs: "8 Jobs Completed",
    status: "Rewarded",
  },
  {
    id: 3,
    initials: "ER",
    name: "Emeka Ralph",
    date: "16 June 2026",
    jobs: "0 Jobs Completed",
    status: "Qualifying",
  },
  {
    id: 4,
    initials: "JA",
    name: "John Adeyemi",
    date: "15 June 2026",
    jobs: "Not yet registered",
    status: "Pending",
  },
  {
    id: 5,
    initials: "SN",
    name: "Sophia Nweze",
    date: "10 June 2026",
    jobs: "Not yet registered",
    status: "Pending",
  },
]

function getReferralStatusStyles(status: string) {
  switch (status) {
    case "Rewarded":
      return { text: "text-[#0b7a5f]" }
    case "Qualifying":
      return { text: "text-[#f4c34a]" }
    default:
      return { text: "text-[#7b857e]" }
  }
}

function getReferralAvatarStyles(status: string) {
  if (status === "Rewarded" || status === "Qualifying") {
    return "bg-[#0b7a5f] text-white"
  }
  return "bg-[#7b857e] text-white"
}

function DesktopReferralsTable() {
  return (
    <div className="px-4 pb-4 pt-1">
      <table className="w-full table-fixed border-collapse text-left">
        <colgroup>
          <col className="w-[30%]" />
          <col className="w-[23%]" />
          <col className="w-[27%]" />
          <col className="w-[20%]" />
        </colgroup>
        <thead>
          <tr>
            <th
              className="pb-2 pl-1 pr-2 text-left text-[11px] font-semibold uppercase tracking-wider text-[#b8bdbc] border-b-[1.5px] border-[#333]"
            >
              Provider
            </th>
            <th
              className="pb-2 pr-2 text-left text-[11px] font-semibold uppercase tracking-wider text-[#b8bdbc] border-b-[1.5px] border-[#333]"
            >
              Date
            </th>
            <th
              className="pb-2 pr-2 text-left text-[11px] font-semibold uppercase tracking-wider text-[#b8bdbc] border-b-[1.5px] border-[#333]"
            >
              Jobs
            </th>
            <th
              className="pb-2 pr-1 text-left text-[11px] font-semibold uppercase tracking-wider text-[#b8bdbc] border-b-[1.5px] border-[#333]"
            >
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {desktopReferralsList.map((referral) => {
            const styles = getReferralStatusStyles(referral.status)
            return (
              <tr key={referral.id} className="border-b border-[#d9dcdb]">
                <td className="whitespace-nowrap py-2 pl-1 pr-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "flex size-[28px] shrink-0 items-center justify-center rounded-full text-[11px] font-black",
                        getReferralAvatarStyles(referral.status),
                      )}
                    >
                      {referral.initials}
                    </div>
                    <span className="truncate text-[13px] font-bold text-[#333]">
                      {referral.name}
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap py-2 pr-2 text-[11px] font-medium text-[#333]">
                  {referral.date}
                </td>
                <td className="whitespace-nowrap py-2 pr-2 text-[11px] font-medium text-[#333]">
                  {referral.jobs}
                </td>
                <td className="whitespace-nowrap py-2 pr-1">
                  <div
                    className={cn(
                      "flex items-center gap-1.5 text-[11px] font-semibold",
                      styles.text,
                    )}
                  >
                    {referral.status === "Rewarded" ? (
                      <CheckCircle className="size-[14px] shrink-0" strokeWidth={2.5} />
                    ) : (
                      <Clock className="size-[14px] shrink-0" strokeWidth={2} />
                    )}
                    {referral.status}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/* ===============================
   MOBILE COMPONENTS (md breakpoint)
   =============================== */

type MobileReferralStatus = "Received" | "Qualifying" | "Pending"

const mobileReferralsList: Array<{
  id: number
  initials: string
  name: string
  jobs: string
  status: MobileReferralStatus
}> = [
  { id: 1, initials: "TA", name: "Tunde Ajayi",   jobs: "12 Jobs Completed",    status: "Received"   },
  { id: 2, initials: "CO", name: "Chiamaka Obi", jobs: "8 Jobs Completed",     status: "Received"   },
  { id: 3, initials: "ER", name: "Emeka Ralph",  jobs: "0 Jobs Completed",     status: "Qualifying" },
  { id: 4, initials: "JA", name: "John Adeyemi", jobs: "Not yet registered",   status: "Pending"    },
  { id: 5, initials: "SN", name: "Sophia Nweze", jobs: "Not yet registered",   status: "Pending"    },
]

function getMobileRowBg(status: MobileReferralStatus) {
  if (status === "Received" || status === "Qualifying") return "bg-[#eef7f2] border-[#cfe6d7]"
  return "bg-[#f1f1f1] border-[#e1e1e1]"
}

function getMobileAvatarBg(status: MobileReferralStatus) {
  if (status === "Received" || status === "Qualifying") return "bg-[#0b7a5f]"
  return "bg-[#6e6e6e]"
}

function getMobileStatusColor(status: MobileReferralStatus) {
  switch (status) {
    case "Received":   return "text-[#0b7a5f]"
    case "Qualifying": return "text-[#e8b639]"
    default:           return "text-[#7b7b7b]"
  }
}

function MobileReferralProgramCard() {
  return (
    <section
      className="flex w-full flex-col gap-5 rounded-[24px] bg-gradient-to-br from-[#28682fcc] to-[#00543a] px-6 py-6 md:hidden"
    >
      <div className="flex w-full items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-wide text-white/85">
            Your Referral Program:
          </p>
          <p className="mt-2 text-[28px] leading-none font-black text-white">SPN-ABC12</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/15 bg-white/15 text-white"
          >
            <Copy className="h-5 w-5" strokeWidth={2} />
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#f4c34a] text-[#0b7a5f]"
          >
            <Share2 className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  )
}

function MobileReferralProgressCard() {
  return (
    <section
      className="w-full rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(16,24,40,0.06)] md:hidden"
    >
      <p className="text-xl font-bold text-spn-ink">5 Referrals Made</p>
      <p className="mt-1.5 text-base font-medium text-spn-ink">
        15 more to unlock <span className="font-bold">₦50,000</span>
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <MobileProgressSegment label="5" active />
        <MobileProgressSegment label="20" />
        <MobileProgressSegment diamond label="50" />
      </div>
    </section>
  )
}

function MobileProgressSegment({
  active = false,
  diamond = false,
  label,
}: {
  active?: boolean
  diamond?: boolean
  label: string
}) {
  return (
    <div>
      <div
        className={cn(
          "h-3 w-full rounded-full",
          active ? "bg-[#0b7a5f]" : "bg-[rgba(11,122,95,0.2)]",
        )}
      />
      <div className="mt-2 flex items-center gap-1 text-sm font-semibold text-[rgba(51,51,51,0.65)]">
        {diamond ? (
          <Diamond className="h-[14px] w-[14px] text-[#7b857e]" strokeWidth={1.75} />
        ) : null}
        <span>{label}</span>
      </div>
    </div>
  )
}

function MobileReferralsList() {
  return (
    <div className="md:hidden">
      <p className="mb-4 text-2xl font-bold text-spn-ink">Your Referrals</p>
      <div className="flex flex-col gap-3">
        {mobileReferralsList.map((referral) => {
          const statusColor = getMobileStatusColor(referral.status)
          return (
            <div
              key={referral.id}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl border px-4 py-4",
                getMobileRowBg(referral.status),
              )}
            >
              <div
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-full text-base font-black text-white",
                  getMobileAvatarBg(referral.status),
                )}
              >
                {referral.initials}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-lg font-bold text-spn-ink">{referral.name}</span>
                <span className="mt-0.5 truncate text-sm font-medium text-spn-ink/70">{referral.jobs}</span>
              </div>
              <div className={cn("flex shrink-0 items-center gap-1.5 text-sm font-semibold", statusColor)}>
                {referral.status === "Received" ? (
                  <CheckCircle className="h-4 w-4 shrink-0" strokeWidth={3} />
                ) : (
                  <Clock className="h-4 w-4 shrink-0" strokeWidth={2.25} />
                )}
                <span>{referral.status}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ===============================
   MAIN VIEW
   =============================== */

export default function ReferralsView() {
  const [status, setStatus] = useState<SpnOverviewStatus>("loaded")
  const layoutContext = useContext(DashboardLayoutContext)

  const handleRetry = () => {
    setStatus("loading")
    setTimeout(() => {
      setStatus("loaded")
    }, 2000)
  }

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-[1180px] min-w-0">
        {/* =========== DESKTOP (md and above) =========== */}
        <div className="hidden md:block">
          <TopNav />

          <div className="mb-6 mt-6 flex items-center justify-between">
            <div>
              <h1 className="text-[22px] font-bold leading-none text-[#333]">Referral Program</h1>
              <p className="mt-2 max-w-[780px] text-[14px] font-semibold leading-none text-[rgba(51,51,51,0.68)]">
                Invite artisans, track qualifying signups, earn rewards
              </p>
            </div>
            <SpnOverviewDevStateSwitcher status={status} onStatusChange={setStatus} />
          </div>

          {status === "error" ? (
            <div className="mt-12 flex items-center justify-center">
              <SpnFullErrorState
                title="Couldn't load referrals"
                descriptionLines={[
                  "Check your connection and try again.",
                  "Your referral code and history are safe.",
                ]}
                onRetry={handleRetry}
              />
            </div>
          ) : status === "loading" ? (
            <div className="mt-24 flex items-center justify-center">
              <div className="size-10 animate-spin rounded-full border-4 border-spn-green border-t-transparent" />
            </div>
          ) : status === "empty" ? (
            <div className="mt-4 grid w-full grid-cols-1 items-start gap-4 md:grid-cols-[525px_560px] md:justify-start">
              <div className="flex min-w-0 flex-col gap-4">
                <DesktopReferralProgramCard />
                <div
                  className={`flex h-[110px] w-[525px] max-w-full flex-col justify-center rounded-[18px] bg-white px-6 py-4 text-center shadow-[${CARD_SHADOW}]`}
                >
                  <p className="text-[14px] font-bold text-[#333]">No referral activity yet</p>
                  <p className="mt-1 text-[12px] text-[rgba(51,51,51,0.7)]">
                    Start sharing your code to track signups and rewards here.
                  </p>
                </div>
              </div>

              <section
                className={`w-[560px] max-w-full rounded-[20px] bg-white p-5 shadow-[${CARD_SHADOW}]`}
              >
                <p className="text-[14px] font-bold text-[#333]">Your Referrals</p>
                <div className="mt-3">
                  <p className="text-[12px] font-semibold text-[#333]">
                    You have not referred anyone yet
                  </p>
                  <p className="mt-1 text-[12px] leading-5 text-[rgba(51,51,51,0.76)]">
                    Share your code above — you&apos;ll earn{" "}
                    <span className="font-semibold">₦10,000</span> once 5 referrals complete a job.
                  </p>
                </div>
              </section>
            </div>
          ) : (
            <div className="mt-4 grid w-full grid-cols-1 items-start gap-4 md:grid-cols-[480px_minmax(520px,1fr)] md:justify-start">
              <div className="flex min-w-0 flex-col gap-4">
                <DesktopReferralProgramCard />
                <DesktopReferralProgressCard />
              </div>

              <section
                className={`w-full max-w-full rounded-[20px] bg-white p-4 shadow-[${CARD_SHADOW}]`}
              >
                <div className="px-2 pb-1 pt-1">
                  <p className="text-[14px] font-bold text-[#333]">Your Referrals</p>
                </div>
                <DesktopReferralsTable />
              </section>
            </div>
          )}
        </div>

        {/* =========== MOBILE (below md) =========== */}
        <div className="md:hidden">
          {/* Header: Hamburger menu + Title + Notification bell */}
          <div className="mb-6 mt-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open menu"
                onClick={layoutContext?.openSidebar}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#0b7a5f] bg-white shadow-sm"
              >
                <Menu className="size-5 text-[#0b7a5f]" strokeWidth={1.5} />
              </button>
              <h1 className="font-['Lato',Arial,sans-serif] text-[28px] font-bold text-spn-ink">Referral Program</h1>
            </div>
            <button
              type="button"
              aria-label="Notifications"
              className="relative grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-[#0b7a5f] bg-white shadow-sm"
            >
              <Bell className="size-5 text-[#f4c34a]" strokeWidth={1.5} />
              <span className="absolute right-2.5 top-2.5 size-2.5 rounded-full bg-[#0b7a5f]" />
            </button>
          </div>

          {status === "error" ? (
            <div className="mt-6">
              <SpnFullErrorState
                title="Couldn't load referrals"
                descriptionLines={[
                  "Check your connection and try again.",
                  "Your referral code and history are safe.",
                ]}
                onRetry={handleRetry}
              />
            </div>
          ) : status === "loading" ? (
            <div className="mt-20 flex items-center justify-center">
              <div className="size-10 animate-spin rounded-full border-4 border-spn-green border-t-transparent" />
            </div>
          ) : status === "empty" ? (
            <div className="mt-2 flex flex-col gap-4">
              <MobileReferralProgramCard />
              <section className="w-full rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(16,24,40,0.06)] text-center">
                <p className="text-lg font-bold text-spn-ink">No referral activity yet</p>
                <p className="mt-1 text-sm text-spn-ink/70">
                  Start sharing your code to track signups and rewards here.
                </p>
              </section>
              <section className="w-full rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(16,24,40,0.06)]">
                <p className="text-xl font-bold text-spn-ink">Your Referrals</p>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-spn-ink">You have not referred anyone yet</p>
                  <p className="mt-1 text-sm leading-5 text-spn-ink/70">
                    Share your code above — you&apos;ll earn{" "}
                    <span className="font-semibold">₦10,000</span> once 5 referrals complete a job.
                  </p>
                </div>
              </section>
            </div>
          ) : (
            <div className="mt-2 flex flex-col gap-6">
              <MobileReferralProgramCard />
              <MobileReferralProgressCard />
              <MobileReferralsList />
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
