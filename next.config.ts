/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['separateweb.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'separateweb.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;