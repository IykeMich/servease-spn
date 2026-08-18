import { useLocation, useNavigate } from "react-router-dom"
import { figmaAssets } from "./assets"

const navItems = [
  { label: "Overview", icon: figmaAssets.categoryActive, path: "/overview" },
  { label: "Milestones", icon: figmaAssets.award01, path: "/milestones" },
  { label: "Badges", icon: figmaAssets.award05, path: "/badges" },
  { label: "Referrals", icon: figmaAssets.share08, path: "/referrals" },
  { label: "Leaderboard", icon: figmaAssets.sketch, path: "/leaderboard" },
]

function Logo() {
  return (
    <div className="flex h-[58px] w-[162px] items-center gap-1.5 rounded-[10px] bg-white px-2 shadow-sm">
      <img
        alt="ServEase Logo"
        src={figmaAssets.logoMark}
        className="shrink-0 object-contain"
        style={{
          width: "45.3186px",
          height: "43.9573px",
          opacity: 1,
        }}
      />
      <div className="flex items-center text-[17.7px] font-bold leading-none tracking-tight">
        <span className="text-[#0b7a5f]">Serv</span>
        <span className="ml-[2px] flex items-center justify-center rounded-[3px] bg-[#0b7a5f] px-[3px] py-[2px] text-[17.7px] font-bold leading-none text-white">
          Ease
        </span>
      </div>
    </div>
  )
}

function ProviderCard() {
  return (
    <div className="mx-auto flex w-full flex-col items-center justify-between gap-3 overflow-hidden rounded-[20px] bg-[linear-gradient(160deg,#2f6f4c_0%,#094f38_100%)] p-4 shadow-md">
      <div className="w-full text-center text-white">
        <p className="text-[12px] font-bold leading-tight tracking-normal text-white">
          Servease Provider Network (SPN)
        </p>
        <div className="mt-1 flex items-center justify-center gap-1">
          <span className="text-[14px] font-light leading-tight text-white">
            Provider Portal
          </span>
          <img alt="Star" className="h-[14px] w-[14px] object-contain" src={figmaAssets.star} />
        </div>
      </div>
      <div className="flex w-full items-center gap-3 rounded-[9999px] bg-white/15 px-3 py-2">
        <img alt="Linda Okoye" className="h-[38px] w-[38px] shrink-0 rounded-full object-cover" src={figmaAssets.avatar} />
        <div className="min-w-0 text-left">
          <p className="truncate text-[14px] font-semibold leading-tight text-white">Linda Okoye</p>
          <p className="text-[12px] font-normal leading-tight text-white/70">Provider</p>
        </div>
      </div>
    </div>
  )
}

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const isControlled = typeof isOpen === "boolean"
  const isVisible = isControlled ? isOpen : true
  const showOverlay = isControlled && isVisible && typeof onClose === "function"

  return (
    <>
      {showOverlay && <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 h-screen w-[235px] shrink-0 flex-col overflow-x-hidden bg-[#f9fffc] opacity-100 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)] transition-transform duration-200 md:static md:flex md:h-[1024px] md:min-h-[1024px] md:translate-x-0 md:visible md:pointer-events-auto ${
          isVisible ? "flex translate-x-0 visible pointer-events-auto" : "flex -translate-x-full invisible pointer-events-none md:translate-x-0"
        }`}
      >
        <div className="flex h-full w-full flex-col justify-between lg:min-h-[1024px]">
          <div>
            <div className="pl-[26.43px] pr-4 pt-[40px]">
              <Logo />
            </div>
            <div className="mx-4 mt-6 h-px bg-[rgba(51,51,51,0.6)]" />
            <div className="min-h-0 flex-1 px-2">
              <nav className="mt-6 flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive =
                    !!item.path && (item.path === location.pathname || (item.path === "/overview" && location.pathname === "/"))
                  const isDisabled = !item.path

                  return (
                    <button
                      key={item.label}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => {
                        if (item.path) {
                          navigate(item.path)
                          onClose?.()
                        }
                      }}
                      className={`relative flex h-[44px] w-full items-center gap-3 rounded-[10px] px-4 text-left text-[15px] font-semibold leading-normal transition ${
                        isActive ? "bg-[#e7f6ec] text-[#0b7a5f]" : "text-[#333] hover:bg-white"
                      } ${isDisabled ? "opacity-40 cursor-not-allowed" : ""}`}
                    >
                      {isActive ? (
                        <span className="absolute right-0 top-0 h-full w-[4px] rounded-tr-[10px] rounded-br-[10px] bg-[#f4c34a]" />
                      ) : null}
                      <img
                        alt=""
                        className="h-[20px] w-[20px]"
                        src={item.icon}
                        style={
                          isActive
                            ? {
                                filter:
                                  "invert(38%) sepia(57%) saturate(361%) hue-rotate(82deg) brightness(94%) contrast(90%)",
                              }
                            : undefined
                        }
                      />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>
          <div className="mt-auto px-3 pb-6 pt-12">
            <ProviderCard />
          </div>
        </div>
      </aside>
    </>
  )
}
