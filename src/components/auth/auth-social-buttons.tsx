import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"
import { AppleSignInButton } from "@/components/auth/apple-sign-in-button"
import { useAuth } from "@/providers/auth-provider"

export function AuthSocialButtons() {
  const { loginWithGoogle, loginWithApple, isLoginPending } = useAuth()

  const handleGoogleCredential = (idToken: string) => {
    loginWithGoogle({ idToken }).catch(() => {
      // surfaced via loginErrorMessage from useAuth()
    })
  }

  const handleAppleCredential = (identityToken: string, firstName?: string, lastName?: string) => {
    loginWithApple({ identityToken, firstName, lastName }).catch(() => {
      // surfaced via loginErrorMessage from useAuth()
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-spn-ink/10" />
        <span className="text-xs font-semibold tracking-wide text-spn-ink/40 uppercase">Or continue with</span>
        <div className="h-px flex-1 bg-spn-ink/10" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <GoogleSignInButton onCredential={handleGoogleCredential} disabled={isLoginPending} />
        <AppleSignInButton onCredential={handleAppleCredential} disabled={isLoginPending} />
      </div>
    </div>
  )
}
