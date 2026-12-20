import { createNeonAuth } from "@neon/auth/next/server";

type NeonAuthInstance = ReturnType<typeof createNeonAuth>;

let cachedNeonAuth: NeonAuthInstance | null = null;

export function getNeonAuth(): NeonAuthInstance | null {
  if (cachedNeonAuth) return cachedNeonAuth;

  const baseUrl = process.env.NEON_AUTH_BASE_URL;
  const secret = process.env.NEON_AUTH_COOKIE_SECRET;

  if (!baseUrl || !secret || secret.length < 32) {
    return null;
  }

  cachedNeonAuth = createNeonAuth({
    baseUrl,
    cookies: {
      secret,
    },
  });

  return cachedNeonAuth;
}
