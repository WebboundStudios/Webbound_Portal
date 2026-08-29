import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid administrative email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
})

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid administrative email address'),
})
