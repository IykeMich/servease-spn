import { z } from "zod"

export const loginFormSchema = z.object({
  username: z.string().min(1, "Email or phone is required"),
  password: z.string().min(1, "Password is required"),
})

export type LoginFormData = z.infer<typeof loginFormSchema>

export const loginFormDefaultValues: LoginFormData = {
  username: "",
  password: "",
}
