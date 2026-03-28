/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // output: export,
  // distDir: 'out', 
  // swcMinify: false,
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '13.71.6.174',
      },
      {
        protocol: 'http',
        hostname: '192.168.4.8',
      },
      {
        protocol: 'http',
        hostname: '192.168.16.15',
      },
      {
        protocol: 'http',
        hostname: '192.168.184.8',
      },
      {
        protocol: 'http',
        hostname: '52.172.148.204',
      },
      {
        protocol: 'https',
        hostname: 'limsuatreportevoke.metropolisindia.com',
      },
    ],
    minimumCacheTTL: 60,
  },  
  basePath:'/report-engine',
  env: {
    URL: process.env.URL,
    URLWITHBASEPATH: process.env.URLWITHBASEPATH,
  },
};

export default nextConfig;
