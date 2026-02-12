import * as z from "zod";

export const RegisterSchema = z.object({
  name: z
    .string()
    .nonempty("Name is required")
    .regex(/^[A-Za-z\s]{3,32}$/, "Name must be 3-32 letters only."),

  email: z
    .string()
    .nonempty("Email is required")
    .regex(/^[\w.-]+@[A-Za-z\d.-]+\.[A-Za-z]{2,}$/, "Invalid email address."),

 password: z
  .string()
  .min(6, "Password must be at least 6 characters"),

repassword: z
  .string()
  .min(6, "Confirm password must be at least 6 characters"),
  phone: z
  .string()
  .nonempty("Phone is required")
  .regex(/^01[0125]\d{8}$/, "Invalid Egyptian phone number. Must be 11 digits starting with 010, 011, 012, or 015."),

})
.refine((data) => data.password === data.repassword, {
  message: "Passwords do not match",
  path: ["repassword"],
});


