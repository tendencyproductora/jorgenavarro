import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.jorgenavarro.online" }],
        destination: "https://jorgenavarro.online/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
