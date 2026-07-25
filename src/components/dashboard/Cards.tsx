import { figmaAssets } from "./assets"

export function TierCard() {
  return (
    <section className="relative w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-[#28682f]/80 via-[#005436] to-[#005436] p-6">
      <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-8">
          <div className="relative h-[142px] w-[142px]">
            <img alt="Tier ring" className="h-full w-full" src={figmaAssets.tierRing} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#f4c34a]/20">
                <img alt="Badge icon" className="h-[20px] w-[20px]" src={figmaAssets.badgeCard} />
              </div>
              <p className="mt-2 text-[20px] font-black leading-none text-white">53%</p>
            </div>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-white">YOUR TIER</p>
            <p className="mt-3 text-[32px] font-black leading-[36px] text-white">Gold</p>
            <p className="mt-2 text-[16px] text-white">
              237 jobs to <span className="font-black">Platinum</span>
            </p>
          </div>
        </div>
        <div className="space-y-3 text-right text-white">
          <p className="text-[14px]">
            Jobs Completed: <span className="font-black">263</span>
          </p>
          <p className="text-[14px]">
            Reward Earnings: <span className="font-black">₦85,000</span>
          </p>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <div className="flex flex-col gap-2 text-[12px] font-semibold text-white sm:flex-row sm:items-center sm:justify-between">
          <span>Earnings towards Platinum</span>
          <span>₦2.9M / ₦50M</span>
        </div>
        <div className="h-[7px] w-full overflow-hidden rounded-full bg-[rgba(244,195,74,0.3)]">
          <div className="h-full w-[24%] rounded-full bg-[#f4c34a]" />
        </div>
        <p className="text-[12px] font-semibold text-white/90">
          Both job count and earnings must be met to advance.
        </p>
      </div>
    </section>
  )
}

export function StatCard({
  icon,
  label,
  value,
  variant,
}: {
  icon: string
  label: string
  value: string
  variant: "white" | "yellow"
}) {
  return (
    <section className={`w-full rounded-[18px] p-7 ${variant === "yellow" ? "bg-[#ffe196]" : "bg-white shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)]"}`}>
      <div className="flex items-start gap-4">
        <img alt="" className="h-[30px] w-[30px]" src={icon} />
        <div>
          <p className="text-[16px] font-semibold leading-normal text-[rgba(51,51,51,0.8)]">{label}</p>
          <p className="mt-3 text-[24px] font-black leading-normal text-[#333]">{value}</p>
        </div>
      </div>
    </section>
  )
}

const climbRows = [
  {
    icon: figmaAssets.climbLock,
    name: "Platinum",
    detail: "+500 Jobs . ₦50M",
    state: "locked",
  },
  {
    icon: figmaAssets.climbGold,
    name: "Gold",
    detail: "+250 Jobs . ₦10M",
    state: "active",
    badge: true,
  },
  {
    icon: figmaAssets.climbSilver,
    name: "Silver",
    detail: "+100 Jobs . ₦1M+",
    state: "muted",
  },
  {
    icon: figmaAssets.climbBronze,
    name: "Bronze",
    detail: "+25 Jobs",
    state: "bronze",
  },
]

function getTone(state: string) {
  if (state === "locked") return "bg-[#8b8b8b]"
  if (state === "active") return "bg-[#ffc845] ring-[4px] ring-[#ffe9a0]"
  if (state === "bronze") return "bg-[#d27a24] ring-[4px] ring-[#eec399]"
  return "bg-[#c9c9c9] ring-[4px] ring-[#e7e7e7]"
}

export function ClimbCard() {
  return (
    <section className="w-full rounded-[20px] bg-white p-6 shadow-[0px_5px_15px_0px_rgba(0,0,0,0.1)]">
      <div>
        <p className="text-[18px] font-bold leading-[24px] text-[#333]">Your Climb</p>
        <p className="mt-2 text-[16px] font-medium leading-[24px] text-[rgba(51,51,51,0.8)]">
          Every completed job moves you up the ladder
        </p>
      </div>
      <div className="relative mt-6 space-y-4 pl-10">
        <div className="absolute left-4 top-0 h-full w-px bg-[#d9d9d9]" />
        {climbRows.map((row) => (
          <div key={row.name} className="relative rounded-full bg-[#f1f4f3] p-4">
            <div className="absolute left-1 top-1 bottom-1 w-3 rounded-full bg-[#d9d9d9]" />
            <div className="flex items-center gap-4">
              <div className={`grid h-[30px] w-[30px] place-items-center rounded-full text-white ${getTone(row.state)}`}>
                {row.state === "locked" ? (
                  <img alt="Locked" className="h-[18px] w-[18px]" src={figmaAssets.climbLock} />
                ) : (
                  <img alt="Completed" className="h-[18px] w-[18px]" src={row.icon} />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[14px] font-medium text-[#333]">{row.name}</p>
                  {row.badge ? (
                    <span className="rounded-[8px] border border-[rgba(51,51,51,0.6)] bg-[rgba(51,51,51,0.15)] px-2 py-[2px] text-[8px] font-medium text-[#333]">
                      You are here
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-[12px] font-medium text-[rgba(51,51,51,0.8)]">{row.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function ReferralCard({ className }: { className?: string }) {
  return (
    <section className={`w-full rounded-[18px] bg-white p-6 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)] ${className || ""}`}>
      <div className="flex items-center justify-between">
        <p className="text-[18px] font-extrabold text-[#333]">Referral Program</p>
        <img alt="Arrow" className="h-[24px] w-[24px] rotate-90" src={figmaAssets.arrowUp01} />
      </div>
      <p className="mt-6 text-[16px] font-bold text-[#333]">5 Referrals Made</p>
      <p className="mt-2 text-[14px] text-[#333]">
        15 more to unlock <span className="font-bold">₦50,000</span>
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <ProgressSegment label="5" active />
        <ProgressSegment label="20" />
        <ProgressSegment diamond label="50" />
      </div>
    </section>
  )
}

function ProgressSegment({ active = false, diamond = false, label }: { active?: boolean; diamond?: boolean; label: string }) {
  return (
    <div>
      <div className={`h-[11px] w-full rounded-[12px] ${active ? "bg-[#0b7a5f]" : "bg-[rgba(11,122,95,0.3)]"}`} />
      <div className="mt-[6px] flex items-center gap-[2px] text-[12px] font-semibold text-[rgba(51,51,51,0.6)]">
        {diamond ? <img alt="Diamond" className="h-[12px] w-[12px]" src={figmaAssets.diamond02} /> : null}
        <span>{label}</span>
      </div>
    </div>
  )
}

export function NextMilestoneCard() {
  return (
    <section className="w-full rounded-[18px] bg-white p-6 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between">
        <p className="text-[14px] font-extrabold text-[#333]">Next Milestone</p>
        <p className="rounded-[8px] bg-[#eaf7f3] px-2 py-1 text-[18px] font-extrabold text-[#0b7a5f]">₦100,000</p>
      </div>
      <p className="mt-5 text-[14px] font-semibold text-[#333]">500 Jobs Completed</p>
      <div className="mt-3 h-[10px] w-full overflow-hidden rounded-[12px] bg-[rgba(11,122,95,0.3)]">
        <div className="h-full w-[31%] rounded-[12px] bg-[#0b7a5f]" />
      </div>
      <p className="mt-3 text-[14px] text-[#333]">
        237 jobs to go - also unlocks Platinum eligibility.
      </p>
    </section>
  )
}
