import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Eye, EyeOff, Lock, Mail } from "lucide-react"
import { Input } from "@/components/ui/input"
import { SpnButton } from "@/components/spn-overview/spn-button"
import { AuthSocialButtons } from "@/components/auth/auth-social-buttons"
import { cn } from "@/lib/utils"
import { useAuth } from "@/providers/auth-provider"
import { loginFormDefaultValues, loginFormSchema, type LoginFormData } from "@/validation/auth/login"

export function AuthLoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const [isRememberMeChecked, setIsRememberMeChecked] = useState(false)
  const { login, isLoginPending, loginErrorMessage } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: loginFormDefaultValues,
  })

  const onSubmit = handleSubmit(async (formData) => {
    try {
      await login(formData)
    } catch {
      // surfaced via loginErrorMessage from useAuth()
    }
  })

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      {loginErrorMessage && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600">
          {loginErrorMessage}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="username" className="text-sm font-semibold text-spn-ink">
          Email or phone number
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-spn-ink/40" strokeWidth={1.75} />
          <Input
            id="username"
            type="text"
            autoComplete="username"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.username)}
            className="h-12 rounded-xl border-spn-ink/15 bg-white pl-11 text-spn-ink placeholder:text-spn-ink/40 focus-visible:border-spn-green focus-visible:ring-spn-green/30"
            {...register("username")}
          />
        </div>
        {errors.username && <p className="text-xs font-medium text-red-600">{errors.username.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="text-sm font-semibold text-spn-ink">
            Password
          </label>
          {/* <a href="#" className="text-xs font-semibold text-spn-green hover:text-spn-green-dark">
            Forgot password?
          </a> */}
        </div>
        <div className="relative">
          <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-spn-ink/40" strokeWidth={1.75} />
          <Input
            id="password"
            type={isPasswordVisible ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-invalid={Boolean(errors.password)}
            className="h-12 rounded-xl border-spn-ink/15 bg-white pr-11 pl-11 text-spn-ink placeholder:text-spn-ink/40 focus-visible:border-spn-green focus-visible:ring-spn-green/30"
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setIsPasswordVisible((previousVisible) => !previousVisible)}
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-3.5 -translate-y-1/2 text-spn-ink/40 transition-colors hover:text-spn-ink active:scale-95"
          >
            {isPasswordVisible ? <EyeOff className="size-4.5" strokeWidth={1.75} /> : <Eye className="size-4.5" strokeWidth={1.75} />}
          </button>
        </div>
        {errors.password && <p className="text-xs font-medium text-red-600">{errors.password.message}</p>}
      </div>

      <button
        type="button"
        onClick={() => setIsRememberMeChecked((previousChecked) => !previousChecked)}
        className="flex items-center gap-2"
      >
        <span
          className={cn(
            "flex size-5 items-center justify-center rounded border-2 transition-colors",
            isRememberMeChecked ? "border-spn-green bg-spn-green" : "border-spn-ink/25 bg-white",
          )}
        >
          {isRememberMeChecked && (
            <svg viewBox="0 0 12 12" fill="none" className="size-3">
              <path d="M2 6.2 4.7 9 10 3" stroke="white" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
        <span className="text-sm font-medium text-spn-ink/70">Remember me</span>
      </button>

      <SpnButton type="submit" disabled={isLoginPending} className="h-12 text-base disabled:opacity-60 hover:text-zinc-200">
        {isLoginPending ? "Signing in..." : "Sign in"}
      </SpnButton>

      <AuthSocialButtons />

      {/* <p className="text-center text-sm text-spn-ink/60">
        Don&apos;t have an account?{" "}
        <a href="#" className="font-semibold text-spn-green hover:text-spn-green-dark">
          Sign up
        </a>
      </p> */}
    </form>
  )
}
