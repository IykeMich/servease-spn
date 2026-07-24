import errorIcon from "@/assets/icon/error-image-with-bg.svg"
import { SpnButton } from "@/components/spn-overview/spn-button"

interface SpnFullErrorStateProps {
  title: string
  descriptionLines: string[]
  onRetry: () => void
}

export function SpnFullErrorState({ title, descriptionLines, onRetry }: SpnFullErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
      <img src={errorIcon} alt="" className="size-13" />

      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold text-spn-ink">{title}</h2>
        {descriptionLines.map((line) => (
          <p key={line} className="text-base text-spn-ink/60">
            {line}
          </p>
        ))}
      </div>

      <SpnButton onClick={onRetry} className="max-w-85 py-3.5 text-base">
        Try again
      </SpnButton>
    </div>
  )
}
