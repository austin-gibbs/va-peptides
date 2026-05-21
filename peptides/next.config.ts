import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Strict output for Vercel
  output: "standalone",

  typedRoutes: true,

  // Transpile the shared design-system workspace package
  transpilePackages: ["@va-health/design-system"],

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
