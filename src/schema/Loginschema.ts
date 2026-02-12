import * as z from "zod";

export const LoginSchema = z.object({
 

  email: z
    .string()
    .nonempty("Email is required")
    .regex(/^[\w.-]+@[A-Za-z\d.-]+\.[A-Za-z]{2,}$/, "Invalid email address."),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
  

})

