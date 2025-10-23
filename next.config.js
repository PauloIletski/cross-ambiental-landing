/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lovable.dev',
      },
    ],
  },
  outputFileTracingRoot: __dirname,
}

module.exports = nextConfig
