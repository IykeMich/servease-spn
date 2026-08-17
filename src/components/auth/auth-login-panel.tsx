import { AuthLoginForm } from "@/components/auth/auth-login-form"
import { SpnServeaseLogo } from "@/components/spn-overview/spn-servease-logo"

export function AuthLoginPanel() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(160deg,#fbfdfc_0%,#eef8f2_45%,#dcf1e4_100%)] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <SpnServeaseLogo size="lg" />
          <p className="mt-1 text-sm text-spn-ink/60">Sign in to your provider dashboard</p>
        </div>

        <div className="rounded-2xl border border-spn-green/10 bg-white/80 p-7 shadow-[0_20px_50px_-24px_rgba(11,122,95,0.35)] backdrop-blur-sm sm:p-9">
          <AuthLoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-spn-ink/40">
          &copy; {new Date().getFullYear()} Servease. All rights reserved.
        </p>
      </div>
    </div>
  )
}
