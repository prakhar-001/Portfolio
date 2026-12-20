/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Website preview screenshots shown when hovering the navbar icons
    remotePatterns: [{ protocol: "https", hostname: "api.microlink.io" }],
    minimumCacheTTL: 60 * 60 * 24 * 7,
  },
};

export default nextConfig;
