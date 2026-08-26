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
        <svg viewBox="0 0 48 48" className="size-4.5" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.3 29.4 35 24 35c-6.1 0-11-4.9-11-11s4.9-11 11-11c2.8 0 5.3 1 7.3 2.7l5.7-5.7C33.6 6.5 29 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.3-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c2.8 0 5.3 1 7.3 2.7l5.7-5.7C33.6 6.5 29 4.5 24 4.5c-7.6 0-14.1 4.3-17.4 10.6l-.3-.4z" />
          <path fill="#4CAF50" d="M24 43.5c5.3 0 10-1.8 13.5-5l-6.2-5.2c-2 1.4-4.5 2.2-7.3 2.2-5.4 0-9.9-3.5-11.5-8.4l-6.5 5C9.9 39.2 16.4 43.5 24 43.5z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.6 1.9-1.9 3.6-3.5 4.9l6.2 5.2C41.9 34.9 43.5 29.9 43.5 24c0-1.2-.1-2.4-.3-3.5z" />
        </svg>
        Continue with Google
      </button>
    )
  }

  return <div ref={containerRef} aria-disabled={disabled} className="h-12 w-full [&>div]:!w-full" />
}
