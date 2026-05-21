const isDevelopment = process.env.NODE_ENV !== "production";

export const marketingSiteUrl =
  process.env.NEXT_PUBLIC_MARKETING_SITE_URL ??
  (isDevelopment
    ? "http://localhost:4321"
    : "https://vahealthandwellness.com");
