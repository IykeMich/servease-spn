import { Copy, Share2 } from "lucide-react"

interface ReferralsCodeCardProps {
  code: string
}

export function ReferralsCodeCard({ code }: ReferralsCodeCardProps) {
  return (
    <div
      className="flex items-center justify-between gap-4 rounded-2xl px-6 py-5"
      style={{ background: "linear-gradient(135deg, #28682fcc, #00543a)" }}
    >
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Your Referral Program:</p>
        <p className="mt-1 truncate text-2xl font-black leading-none text-white">{code}</p>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-95"
          aria-label="Copy referral code"
        >
          <Copy className="size-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-xl bg-spn-gold text-spn-green transition-colors hover:bg-spn-gold-light active:scale-95"
          aria-label="Share referral code"
        >
          <Share2 className="size-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
