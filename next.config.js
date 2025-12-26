/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Are.na CDN domains
      {
        protocol: 'https',
        hostname: 'd2w9rnfcy7mm78.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'images.are.na',
      },
      {
        protocol: 'https',
        hostname: 'assets.are.na',
      },
      {
        protocol: 'https',
        hostname: 'api.are.na',
      },
    ],
  },
};

export default nextConfig;
