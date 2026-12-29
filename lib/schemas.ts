import { z } from "zod";

// Register form rules, matching the backend DTO
export const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Full name is required"),
    email: z.email("Enter a valid email address"),
    phone: z
      .string()
      .regex(/^9[78]\d{8}$/, "Enter a valid 10-digit Nepali mobile number"),
    address: z.string().trim().min(1, "Delivery address is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// TypeScript type created from the rules above
export type RegisterData = z.infer<typeof registerSchema>;


// Login form rules
export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean(),
});

export type LoginData = z.infer<typeof loginSchema>;


// Forget password form rules
export const forgetPasswordSchema = z.object({
  email: z.email("Enter a valid email address"),
});

export type ForgetPasswordData = z.infer<typeof forgetPasswordSchema>;