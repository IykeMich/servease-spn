import { figmaAssets } from "./assets"

export function TopNav() {
  return (
    <div className="mb-6 grid gap-4 xl:grid-cols-[1.4fr_0.6fr] items-center">
      <label className="relative flex min-w-0 items-center rounded-[42px] bg-[rgba(97,97,97,0.1)] px-6 py-3">
        <img alt="" className="h-[16px] w-[16px]" src={figmaAssets.search} />
        <span className="ml-3 text-[16px] font-medium leading-normal text-[rgba(51,51,51,0.6)]">Search</span>
        <input aria-label="Search" className="ml-4 min-w-0 flex-1 bg-transparent text-[16px] outline-none" />
      </label>
      <div className="flex flex-wrap items-center justify-end gap-3">
        <button className="flex h-[42px] min-w-[152px] items-center justify-center rounded-[8px] bg-[#0b7a5f] opacity-60 px-4 text-white" type="button">
          <img alt="" className="h-[20px] w-[20px]" src={figmaAssets.calendar} />
          <span className="ml-3 text-[14px] font-semibold">30th May 2025</span>
        </button>
        <button
          aria-label="Notifications"
          className="grid h-[56px] w-[58px] place-items-center rounded-[11.39px] border border-[rgba(11,122,95,0.5)] bg-[rgba(11,122,95,0.1)]"
          type="button"
        >
          <img alt="" className="h-[28px] w-[28px]" src={figmaAssets.notification} />
        </button>
        <button className="flex min-w-[220px] items-center gap-3 rounded-[15px] border border-[rgba(11,122,95,0.5)] bg-[rgba(11,122,95,0.1)] px-4 py-3" type="button">
          <img alt="Linda Okoye" className="h-[35px] w-[35px] rounded-full object-cover" src={figmaAssets.avatar} />
          <div className="flex flex-col">
            <span className="text-[14px] font-semibold text-[#333]">Linda Okoye</span>
            <span className="text-[12px] font-semibold text-[rgba(51,51,51,0.6)]">Provider</span>
          </div>
        </button>
      </div>
    </div>
  )
}
