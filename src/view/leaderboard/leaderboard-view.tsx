import { useState } from "react"
import { ChevronLeft } from "lucide-react"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import { TopNav } from "@/components/dashboard/TopNav"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { SpnOverviewDevStateSwitcher } from "@/components/spn-overview/spn-overview-dev-state-switcher"
import type { SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"
import { figmaAssets } from "@/components/dashboard/assets"
import { dashboardTokens } from "@/lib/dashboard-tokens"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

const podiumProviders = [
  {
    name: "Chidi Obi",
    initials: "CO",
    trade: "Plumber",
    jobs: "125 Jobs",
    image: figmaAssets.leaderboardChidi,
    icon: figmaAssets.award05Png,
    cardClassName: "h-[128px] w-[132px]",
  },
  {
    name: "Isaac Okiki",
    initials: "IO",
    trade: "Electrician",
    jobs: "205 Jobs",
    image: figmaAssets.leaderboardAkiki,
    isWinner: true,
    icon: figmaAssets.crownIcon,
    cardClassName: "h-[150px] w-[132px]",
  },
  {
    name: "Festus Raymond",
    initials: "FR",
    trade: "Carpenter",
    jobs: "101 Jobs",
    image: figmaAssets.leaderboardFestus,
    icon: figmaAssets.award05Alt,
    cardClassName: "h-[128px] w-[132px]",
  },
]

const leaderboardRows = [
  { rank: "4", name: "Chidi Obi", initials: "CO", trade: "Plumber", jobs: "97 Jobs" },
  { rank: "5", name: "Jack Adesanya", initials: "JA", trade: "Plumber", jobs: "92 Jobs" },
  { rank: "6", name: "Rachel Ade", initials: "RA", trade: "Makeup Artist", jobs: "88 Jobs" },
  { rank: "7", name: "Ngozi Adiche", initials: "NA", trade: "Private Chef", jobs: "79 Jobs" },
  { rank: "8", name: "Yusuf Bello", initials: "YB", trade: "Electrician", jobs: "72 Jobs" },
  { rank: "9", name: "Grace Effiong", initials: "GE", trade: "Painter", jobs: "68 Jobs" },
  { rank: "10", name: "Kelvin Okoye", initials: "KO", trade: "Mechanic", jobs: "64 Jobs" },
  { rank: "11", name: "Adaeze Chukwu", initials: "AC", trade: "Carpenter", jobs: "59 Jobs" },
  { rank: "12", name: "Musa Ibrahim", initials: "MI", trade: "Cleaner", jobs: "56 Jobs" },
]

function PodiumAvatar({
  image,
  name,
}: {
  image: string
  name: string
}) {
  return (
    <div className="absolute left-1/2 top-0 h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-[#0b7a5f] bg-white p-[3px] shadow-sm">
      <img className="h-full w-full rounded-full object-cover" src={image} alt={name} />
    </div>
  )
}

function PodiumCard() {
  return (
    <Card className="h-[255px] w-[430px] rounded-[20px] border-0 bg-white py-0 shadow-[0px_5px_15px_0px_rgba(0,0,0,0.1)]">
      <CardContent className="h-full px-[18px] py-[22px]">
        <p className="text-[14px] font-normal leading-[24px] text-[#333]">Top providers this month, ranked by jobs completed</p>
        <div className="mt-[27px] flex h-[170px] items-end justify-center gap-[14px]">
          {podiumProviders.map((provider) => (
            <div
              key={provider.name}
              className={`relative flex flex-col items-center rounded-[18px] bg-[#e0f1ee] px-[8px] pb-[13px] pt-[38px] ${provider.cardClassName}`}
            >
              <PodiumAvatar
                image={provider.image}
                name={provider.name}
              />
              <p className="whitespace-nowrap text-center text-[14px] font-bold leading-normal text-[#333]">{provider.name}</p>
              <div className="mt-[4px] h-[18px]">
                <img className="h-[18px] w-[18px] object-contain" src={provider.icon ?? (provider.isWinner ? figmaAssets.leaderboardCrown : figmaAssets.award05)} alt="Achievement icon" />
              </div>
              <p className="mt-[3px] text-center text-[12px] font-normal leading-normal text-[rgba(51,51,51,0.6)]">{provider.trade}</p>
              <p className="mt-[4px] text-center text-[14px] font-extrabold leading-normal text-[#0b7a5f]">{provider.jobs}</p>
              {provider.isWinner ? <p className="mt-[9px] whitespace-nowrap text-center text-[12px] font-black leading-normal text-[#333]">#No 1 on board</p> : null}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function RankAvatar({ initials, active = false }: { initials: string; active?: boolean }) {
  return (
    <Avatar className={`h-[25px] w-[25px] ${active ? "bg-white" : "bg-[#b8dad3]"}`}>
      <AvatarFallback className={`text-[12px] font-bold ${active ? "text-[#0b7a5f]" : "text-white"}`}>{initials}</AvatarFallback>
    </Avatar>
  )
}

function LeaderboardTable() {
  return (
    <Card className="w-full min-w-0 overflow-hidden rounded-[12px] border-0 bg-white py-0 shadow-[0px_5px_15px_0px_rgba(0,0,0,0.1)]">
      <CardContent className="px-0">
        <div className="grid h-[45px] grid-cols-[48px_minmax(140px,1fr)_minmax(100px,120px)_minmax(80px,1fr)] items-center border-b border-[rgba(51,51,51,0.18)] px-[30px] text-[14px] font-bold uppercase leading-normal text-[rgba(51,51,51,0.3)]">
          <span>Rank</span>
          <span>Provider Name</span>
          <span>Trade</span>
          <span className="text-right">Jobs</span>
        </div>

        {leaderboardRows.map((row) => (
          <div
            key={`${row.rank}-${row.name}`}
            className="grid h-[48px] min-w-0 grid-cols-[48px_minmax(140px,1fr)_minmax(100px,120px)_minmax(80px,1fr)] items-center border-b border-[rgba(51,51,51,0.3)] px-[30px] text-[14px] leading-normal text-[#333]"
          >
            <span>{row.rank}</span>
            <div className="flex min-w-0 items-center gap-[6px]">
              <RankAvatar initials={row.initials} />
              <span className="truncate font-bold">{row.name}</span>
            </div>
            <span className="font-normal">{row.trade}</span>
            <span className="text-right font-extrabold text-[#0b7a5f]">{row.jobs}</span>
          </div>
        ))}

        <div className="grid h-[67px] grid-cols-[48px_minmax(150px,1fr)_210px] items-center bg-[#88c4b8] px-[30px] text-[14px] leading-normal text-white">
          <span>_</span>
          <div className="flex items-center gap-[6px] font-bold">
            <RankAvatar initials="LO" active />
            <span>Linda Okoye (You)</span>
          </div>
          <span className="font-normal leading-[18px]">Complete your first job to appear on the leaderboard</span>
        </div>
      </CardContent>
    </Card>
  )
}

export default function LeaderboardView() {
  const [status, setStatus] = useState<SpnOverviewStatus>("loaded")

  const handleRetry = () => {
    setStatus("loading")
    setTimeout(() => {
      setStatus("loaded")
    }, 1500)
  }

  return (
    <DashboardLayout>
      <div className="min-w-0">
        {/* ========== Desktop Layout (md and above) ========== */}
        <div className="hidden md:block">
          <TopNav />

          <section className="mt-[28px]">
            <div className="mb-6 mt-6 flex items-center justify-between">
              <div>
                <h1 className="text-[24px] font-bold leading-normal text-[#333]">Leaderboard</h1>
                <p className="mt-[2px] text-[18px] font-semibold leading-[24px] text-[rgba(51,51,51,0.8)]">
                  Top providers this month, ranked by jobs completed.
                </p>
              </div>
              <SpnOverviewDevStateSwitcher status={status} onStatusChange={setStatus} />
            </div>
          </section>

          {status === "error" ? (
            <div className="mt-12">
              <SpnFullErrorState
                title="Couldn't load the leaderboard"
                descriptionLines={["Check your connection and try again.", "Your leaderboard position is still safe."]}
                onRetry={handleRetry}
              />
            </div>
          ) : (
            <section className="mt-[16px] grid w-full grid-cols-1 gap-6 lg:grid-cols-[430px_1fr]" style={{ color: dashboardTokens.colors.text }}>
              <PodiumCard />
              <LeaderboardTable />
            </section>
          )}
        </div>

        {/* ========== Mobile Layout (below md) ========== */}
        <div className="md:hidden">
          {/* Mobile Header: Back Arrow + Title */}
          <div className="mb-6 mt-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Go back"
                onClick={() => window.history.back()}
                className="grid h-10 w-10 shrink-0 place-items-center text-spn-ink"
              >
                <ChevronLeft className="h-7 w-7 text-spn-ink" strokeWidth={2} />
              </button>
              <h1 className="font-['Lato',Arial,sans-serif] text-[26px] font-bold text-spn-ink">Leaderboard</h1>
            </div>
            <SpnOverviewDevStateSwitcher status={status} onStatusChange={setStatus} />
          </div>

          {status === "error" ? (
            <div className="mt-8">
              <SpnFullErrorState
                title="Couldn't load the leaderboard"
                descriptionLines={["Check your connection and try again.", "Your leaderboard position is still safe."]}
                onRetry={handleRetry}
              />
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {/* Top Podium Card for Mobile */}
              <div className="w-full rounded-[24px] bg-white p-5 shadow-[0px_5px_20px_0px_rgba(0,0,0,0.06)]">
                <p className="mb-8 text-center text-[13px] font-medium text-gray-500">
                  Top providers this month, ranked by jobs completed
                </p>

                <div className="grid grid-cols-3 gap-2.5 items-end">
                  {/* Rank 2: Chidi Obi */}
                  <div className="flex flex-col items-center rounded-[20px] bg-[#eef8f3] px-2 pb-4 pt-8 text-center">
                    <div className="relative -mt-12 mb-2">
                      <img
                        src={figmaAssets.leaderboardChidi}
                        alt="Chidi Obi"
                        className="h-14 w-14 rounded-full border-2 border-[#0b7a5f] bg-white object-cover shadow-sm"
                      />
                    </div>
                    <span className="text-[13px] font-bold leading-tight text-[#333]">Chidi Obi</span>
                    <img src={figmaAssets.award05Png} alt="Badge" className="my-1 h-4 w-4 object-contain" />
                    <span className="text-[11px] font-medium text-gray-400">Plumber</span>
                    <span className="mt-1 text-[13px] font-extrabold text-[#0b7a5f]">125 Jobs</span>
                  </div>

                  {/* Rank 1: Isaac Okiki */}
                  <div className="relative -top-1 flex flex-col items-center rounded-[20px] bg-[#eef8f3] px-2 pb-4 pt-9 text-center">
                    <div className="relative -mt-14 mb-2">
                      <img
                        src={figmaAssets.leaderboardAkiki}
                        alt="Isaac Okiki"
                        className="h-16 w-16 rounded-full border-2 border-[#0b7a5f] bg-white object-cover shadow-sm"
                      />
                    </div>
                    <span className="text-[14px] font-bold leading-tight text-[#333]">Isaac Okiki</span>
                    <img src={figmaAssets.crownIcon} alt="Crown" className="my-1 h-4 w-4 object-contain" />
                    <span className="text-[11px] font-medium text-gray-400">Electrician</span>
                    <span className="mt-1 text-[14px] font-extrabold text-[#0b7a5f]">205 Jobs</span>
                    <span className="mt-2 text-[11px] font-bold text-[#333]">#No 1 on board</span>
                  </div>

                  {/* Rank 3: Festus Raymond */}
                  <div className="flex flex-col items-center rounded-[20px] bg-[#eef8f3] px-2 pb-4 pt-8 text-center">
                    <div className="relative -mt-12 mb-2">
                      <img
                        src={figmaAssets.leaderboardFestus}
                        alt="Festus Raymond"
                        className="h-14 w-14 rounded-full border-2 border-[#0b7a5f] bg-white object-cover shadow-sm"
                      />
                    </div>
                    <span className="text-[13px] font-bold leading-tight text-[#333]">Festus Raymond</span>
                    <img src={figmaAssets.award05Alt} alt="Badge" className="my-1 h-4 w-4 object-contain" />
                    <span className="text-[11px] font-medium text-gray-400">Carpenter</span>
                    <span className="mt-1 text-[13px] font-extrabold text-[#0b7a5f]">101 Jobs</span>
                  </div>
                </div>
              </div>

              {/* Mobile Leaderboard Rows (Ranks 4-12 + Current User) */}
              <div className="flex flex-col gap-3">
                {leaderboardRows.map((row) => (
                  <div
                    key={`${row.rank}-${row.name}`}
                    className="flex items-center justify-between rounded-[20px] bg-white px-5 py-3.5 shadow-[0px_4px_16px_rgba(0,0,0,0.04)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-5 text-[14px] font-bold text-[#333]">{row.rank}.</span>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b6ded3] text-[13px] font-bold text-white">
                        {row.initials}
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-[14px] font-bold leading-tight text-[#333]">{row.name}</span>
                        <span className="mt-0.5 text-[12px] font-normal leading-tight text-gray-400">{row.trade}</span>
                      </div>
                    </div>
                    <span className="text-[14px] font-extrabold text-[#0b7a5f]">{row.jobs}</span>
                  </div>
                ))}

                {/* Featured User Row (Linda Okoye - You) */}
                <div className="mt-1 flex items-center justify-between rounded-[20px] bg-[#70bba7] px-5 py-3.5 text-white shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-5 text-[14px] font-bold text-white">_</span>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-bold text-[#0b7a5f]">
                      LO
                    </div>
                    <span className="whitespace-nowrap text-[14px] font-bold text-white">Linda Okoye (You)</span>
                  </div>
                  <span className="max-w-[160px] text-right text-[11px] font-normal leading-tight text-white/90">
                    Complete your first job to appear on the leaderboard
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
