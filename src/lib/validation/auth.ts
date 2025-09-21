
import { z } from 'zod';

export const signInSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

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

export const signUpStep4Schema = z.object({
    interests: z.array(z.string()).min(1, { message: 'Please select at least one interest.' }),
});

export const signUpSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters long.' }),
  confirmPassword: z.string(),
  username: z.string().min(3, { message: 'Username must be at least 3 characters long.' }),
  name: z.string().min(2, { message: 'Name must be at least 2 characters long.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  interests: z.array(z.string()).min(1, { message: 'Please select at least one interest.' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match.",
  path: ['confirmPassword'],
});


export type SignUpSchema = z.infer<typeof signUpSchema>;
