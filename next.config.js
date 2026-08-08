/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true
  },
  images: {
    // allow self-hosted and common CDN hosts; add origins if needed
    domains: ["images.unsplash.com"]
  }
};

module.exports = nextConfig;