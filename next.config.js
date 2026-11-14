/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push("undici");
    }
    return config;
  },
    images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "portfolio-backend-rouge-ten.vercel.app",
        pathname: "/api/v1/photo/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;