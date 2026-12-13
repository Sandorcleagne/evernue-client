import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Add your Cloudinary host when product photos are uploaded.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
