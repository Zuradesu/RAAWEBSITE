import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // opsional tapi sering membantu kalau ada trailing slash di hosting statis
  trailingSlash: true,
};

export default nextConfig;
