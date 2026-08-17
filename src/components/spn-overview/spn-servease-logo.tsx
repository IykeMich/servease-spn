import serveaseLogoMark from "@/assets/icon/servease-logo-mark.svg"
import { cn } from "@/lib/utils"

interface SpnServeaseLogoProps {
  size?: "sm" | "lg"
  className?: string
}

const spnServeaseLogoSizeClassName: Record<NonNullable<SpnServeaseLogoProps["size"]>, { mark: string; text: string }> = {
  sm: { mark: "size-6", text: "text-lg" },
  lg: { mark: "size-11", text: "text-3xl" },
}

export function SpnServeaseLogo({ size = "sm", className }: SpnServeaseLogoProps) {
  const sizeClassName = spnServeaseLogoSizeClassName[size]

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <img src={serveaseLogoMark} alt="" className={cn("shrink-0", sizeClassName.mark)} />
      <div className={cn("flex items-center font-poppins font-bold leading-none", sizeClassName.text)}>
        <span className="text-spn-green">Serv</span>
        <span className="ml-0.5 rounded-[3px] bg-spn-green px-1.5 py-1 text-white">Ease</span>
      </div>
    </div>
  )
}
