import errorIcon from "@/assets/icon/error-image-with-bg.svg"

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

      <button
        type="button"
        onClick={onRetry}
        className="w-full max-w-[340px] rounded-lg bg-spn-green py-3.5 text-base font-semibold text-white transition-colors hover:bg-spn-green-dark active:scale-[0.98]"
      >
        Try again
      </button>
    </div>
  )
}
