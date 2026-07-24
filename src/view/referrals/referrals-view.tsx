import { Copy, Share2 } from "lucide-react"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import { TopNav } from "@/components/dashboard/TopNav"
import { ReferralCard } from "@/components/dashboard/Cards"

function ReferralProgramCard() {
  return (
    <section className="rounded-[20px] bg-gradient-to-br from-[#28682f] via-[#0d5e38] to-[#0c4f31] p-6 shadow-[0px_5px_20px_0px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-[#c9e5d2]">
            Your Referral Program:
          </p>
          <p className="mt-5 text-[32px] font-black text-white">SPN-ABC12</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[14px] border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
          >
            <Copy className="size-5" />
          </button>
          <button
            type="button"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#f4c34a] text-[#0b7a5f] transition hover:bg-[#e2bd44]"
          >
            <Share2 className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default function ReferralsView() {
  return (
    <DashboardLayout>
      <main className="min-w-0">
        <TopNav />

        <div className="mt-6 lg:mt-8">
          <h1 className="text-2xl font-bold text-[#333]">Referral Program</h1>
          <p className="mt-1 max-w-[780px] text-[18px] font-semibold text-[rgba(51,51,51,0.8)]">
            Invite artisans, track qualifying signups, earn rewards.
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <ReferralProgramCard />
            <ReferralCard />
          </div>

          <section className="rounded-[20px] bg-white p-6 shadow-[0px_5px_20px_0px_rgba(0,0,0,0.1)]">
            <p className="text-[18px] font-bold text-[#333]">Your Referrals</p>
            <div className="mt-6 space-y-3">
              <p className="text-[16px] font-semibold text-[#333]">You have not referred anyone yet</p>
              <p className="text-[14px] leading-6 text-[rgba(51,51,51,0.76)]">
                Share your code above — you&apos;ll earn <span className="font-semibold">₦10,000</span> once 5 referrals complete a job.
              </p>
            </div>
          </section>
        </div>
      </main>
    </DashboardLayout>
  )
}
