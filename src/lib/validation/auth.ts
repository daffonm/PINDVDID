
import { z } from 'zod';

export const signUpStep1Schema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

export const signUpStep2Schema = z.object({
  password: z.string().min(8, { message: 'Password must be at least 8 characters long.' }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match.",
  path: ['confirmPassword'],
});

export const signUpStep3Schema = z.object({
  username: z.string().min(3, { message: 'Username must be at least 3 characters long.' }),
  name: z.string().min(2, { message: 'Name must be at least 2 characters long.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
});

export const signUpSchema = signUpStep1Schema.merge(signUpStep2Schema).merge(signUpStep3Schema).extend({
  interests: z.array(z.string()).min(1, { message: 'Please select at least one interest.' }),
});

export type SignUpSchema = z.infer<typeof signUpSchema>;

    