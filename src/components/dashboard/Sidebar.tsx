import { figmaAssets } from "./assets"

const navItems = [
  { label: "Overview", icon: figmaAssets.categoryActive, active: true },
  { label: "Milestones", icon: figmaAssets.award01 },
  { label: "Badges", icon: figmaAssets.award05 },
  { label: "Referrals", icon: figmaAssets.share08 },
  { label: "Leaderboard", icon: figmaAssets.sketch },
]

function Logo() {
  return (
    <div className="relative h-[58px] w-[162px] rounded-[10px] bg-white">
      <img alt="" className="absolute left-[7.43px] top-0 h-[57.442px] w-[65.9px] object-contain" src={figmaAssets.logoMark} />
      <p className="absolute left-[58.49px] top-[19px] font-['Poppins',Arial,sans-serif] text-[17.708px] leading-none text-[#0b7a5f]">
        Serv
      </p>
      <div className="absolute left-[99.96px] top-[19.9px] flex h-[16.915px] items-center justify-center rounded-[2.985px] bg-[#0b7a5f] px-[2px]">
        <p className="font-['Poppins',Arial,sans-serif] text-[17.708px] leading-[26.563px] text-white">Ease</p>
      </div>
    </div>
  )
}

function ProviderCard() {
  return (
    <div
      className="mx-auto flex h-[133px] w-full max-w-[209px] flex-col justify-between overflow-hidden rounded-[18px] bg-[linear-gradient(153.0927440430241deg,rgba(40,104,47,0.8)_17.936%,rgb(0,84,58)_85.24%)] px-4 py-3"
    >
      <div className="space-y-1 text-center text-white">
        <p
          className="whitespace-nowrap leading-none"
          style={{
            fontFamily: "Lato, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "12px",
            lineHeight: "100%",
            letterSpacing: "0%",
            color: "#FFFFFF",
          }}
        >
          Servease Provider Network (SPN)
        </p>
        <div className="mx-auto flex items-center justify-center gap-2">
          <span
            style={{
              fontFamily: "Lato, Arial, sans-serif",
              fontWeight: 300,
              fontSize: "14px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#FFFFFF",
            }}
          >
            Provider Portal
          </span>
          <img alt="Star" className="h-[15px] w-[15px]" src={figmaAssets.star} />
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[193px] items-center gap-3 rounded-full bg-white/10 px-3 py-2">
        <img alt="Linda Okoye" className="h-[40px] w-[40px] rounded-full object-cover" src={figmaAssets.avatar} />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold text-white">Linda Okoye</p>
          <p className="text-[12px] font-medium text-white/70">Provider</p>
        </div>
      </div>
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="flex min-h-screen w-[240px] flex-col overflow-y-auto overflow-x-hidden bg-[#f9fffc] pb-6 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)]">
      <div className="px-4 pt-10">
        <Logo />
      </div>
      <div className="mx-4 mt-6 h-px bg-[rgba(51,51,51,0.6)]" />
      <nav className="mt-6 flex flex-col gap-2 px-2">
        {navItems.map((item) => (
          <button
            className={`relative flex h-[49px] w-full items-center gap-3 rounded-[10px] px-6 text-left text-[20px] font-semibold leading-[24px] transition ${item.active ? "bg-[rgba(11,122,95,0.2)] text-[#0b7a5f]" : "text-[#333] hover:bg-white"}`}
            key={item.label}
            type="button"
          >
            {item.active ? <span className="absolute right-0 top-0 h-full w-[5px] rounded-tr-[10px] rounded-br-[10px] bg-[#f4c34a]" /> : null}
            <img alt="" className="h-[24px] w-[24px]" src={item.icon} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto px-4 pt-6">
        <ProviderCard />
      </div>
    </aside>
  )
}
