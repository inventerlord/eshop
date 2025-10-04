import * as z from "zod"


export const loginFormSchema = z.object({
  username: z.string(),
  password: z.string().min(6, "Password must be atlest 6 characters")
})



export type LoginFormValues = z.infer<typeof loginFormSchema>