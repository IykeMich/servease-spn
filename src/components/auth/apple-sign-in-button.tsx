import { useEffect, useState } from "react"
import { useExternalScript } from "@/lib/use-external-script"

const APPLE_JS_SCRIPT_SRC = "https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js"

interface AppleSignInButtonProps {
  onCredential: (identityToken: string, firstName?: string, lastName?: string) => void
  disabled?: boolean
}

export function AppleSignInButton({ onCredential, disabled }: AppleSignInButtonProps) {
  const clientId = import.meta.env.VITE_APPLE_CLIENT_ID
  const redirectUri = import.meta.env.VITE_APPLE_REDIRECT_URI
  const isConfigured = Boolean(clientId && redirectUri)
  const isScriptLoaded = useExternalScript(isConfigured ? APPLE_JS_SCRIPT_SRC : undefined)
  const [isSigningIn, setIsSigningIn] = useState(false)

  useEffect(() => {
    if (!isScriptLoaded || !isConfigured || !window.AppleID) {
      return
    }

    window.AppleID.auth.init({
      clientId: clientId as string,
      scope: "name email",
      redirectURI: redirectUri as string,
      usePopup: true,
    })
  }, [isScriptLoaded, isConfigured, clientId, redirectUri])

  const handleClick = async () => {
    if (!window.AppleID) {
      return
    }
    setIsSigningIn(true)
    try {
      const response = await window.AppleID.auth.signIn()
      onCredential(response.authorization.id_token, response.user?.name?.firstName, response.user?.name?.lastName)
    } catch {
      // User cancelled the popup or Apple returned an error; nothing to surface here.
    } finally {
      setIsSigningIn(false)
    }
  }

  if (!isConfigured) {
    return (
      <button
        type="button"
        disabled
        title="Apple sign-in is not configured for this environment"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-spn-ink/15 bg-white text-sm font-semibold text-spn-ink/40"
      >
        <svg viewBox="0 0 384 512" className="size-4" fill="currentColor" aria-hidden="true">
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
        Continue with Apple
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || isSigningIn || !isScriptLoaded}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-spn-ink/15 bg-black text-sm font-semibold text-white transition-opacity hover:opacity-90 active:scale-[0.99] disabled:opacity-60"
    >
      <svg viewBox="0 0 384 512" className="size-4" fill="currentColor" aria-hidden="true">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
      {isSigningIn ? "Signing in..." : "Continue with Apple"}
    </button>
  )
}
