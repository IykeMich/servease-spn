import { useEffect, useRef } from "react"
import { useExternalScript } from "@/lib/use-external-script"

const GOOGLE_GSI_SCRIPT_SRC = "https://accounts.google.com/gsi/client"

interface GoogleSignInButtonProps {
  onCredential: (idToken: string) => void
  disabled?: boolean
}

export function GoogleSignInButton({ onCredential, disabled }: GoogleSignInButtonProps) {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
  const containerRef = useRef<HTMLDivElement>(null)
  const isScriptLoaded = useExternalScript(clientId ? GOOGLE_GSI_SCRIPT_SRC : undefined)

  useEffect(() => {
    if (!isScriptLoaded || !clientId || !containerRef.current || !window.google) {
      return
    }

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: (response) => onCredential(response.credential),
    })

    containerRef.current.innerHTML = ""
    window.google.accounts.id.renderButton(containerRef.current, {
      type: "standard",
      theme: "outline",
      size: "large",
      shape: "rectangular",
      width: "100%",
      text: "continue_with",
    })
    // onCredential intentionally excluded: re-initializing on every render
    // would tear down and re-render Google's own button unnecessarily.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isScriptLoaded, clientId])

  if (!clientId) {
    return (
      <button
        type="button"
        disabled
        title="Google sign-in is not configured for this environment"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-spn-ink/15 bg-white text-sm font-semibold text-spn-ink/40"
      >
        Continue with Google
      </button>
    )
  }

  return <div ref={containerRef} aria-disabled={disabled} className="h-12 w-full [&>div]:!w-full" />
}
