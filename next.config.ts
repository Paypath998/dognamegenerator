import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dognamegenerator.online" }],
        destination: "https://dognamegenerator.online/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          { type: "host", value: "dognamegenerator.online" },
          {
            type: "header",
            key: "x-forwarded-proto",
            value: "http",
          },
        ],
        destination: "https://dognamegenerator.online/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
