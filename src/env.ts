import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  DATABASE_URL: z.string().optional().default("postgresql://postgres:postgres@localhost:5432/readshelf?schema=public"),
  NEXTAUTH_SECRET: z.string().min(16).default("dev_super_secret_session_encryption_key_min_32_chars_readshelf"),
  NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string().default("rzp_test_ReadShelfDemoKey123"),
  RAZORPAY_KEY_SECRET: z.string().default("rzp_test_secret_ReadShelfDemoSecret456"),
  RAZORPAY_WEBHOOK_SECRET: z.string().default("rzp_webhook_secret_dev_testing"),
  RESEND_API_KEY: z.string().optional().default("re_test_mock_resend_api_key"),
  EMAIL_FROM: z.string().email().default("noreply@readshelf.in"),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  DATABASE_URL: process.env.DATABASE_URL,
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
  NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
  RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  EMAIL_FROM: process.env.EMAIL_FROM || "noreply@readshelf.in",
});
