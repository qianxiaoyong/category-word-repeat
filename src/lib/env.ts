import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().default("英语单词跟读"),
  NEXT_PUBLIC_SIGNUP_URL: z.string().url().optional(),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  ANALYTICS_ENABLED: z
    .string()
    .optional()
    .transform((v) => v !== "false"),
  NODE_ENV: z.enum(["development", "test", "production"]).optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid environment variables: ${parsed.error.message}`);
}

const env = parsed.data;

const isProduction = env.NODE_ENV === "production";
const hasSupabaseConfig = Boolean(
  env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY
);

if (isProduction && env.ANALYTICS_ENABLED && !hasSupabaseConfig) {
  throw new Error(
    "Production requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY when analytics is enabled"
  );
}

export const appEnv = {
  appName: env.NEXT_PUBLIC_APP_NAME,
  signupUrl: env.NEXT_PUBLIC_SIGNUP_URL ?? "",
  supabaseUrl: env.SUPABASE_URL ?? "",
  supabaseServiceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  analyticsEnabled: env.ANALYTICS_ENABLED && hasSupabaseConfig,
};
