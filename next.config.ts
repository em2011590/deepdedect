import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  // Image optimization for better performance
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
    // Enable AVIF format for better compression
    formats: ['image/avif', 'image/webp'],
    // Responsive sizes
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Cache on CDN for 31 days
    minimumCacheTTL: 2592000,
  },
  
  // Turbopack configuration
  turbopack: {
    root: path.resolve(__dirname),
  },

  // Compression and optimization
  compress: true,

  // React strict mode for development
  reactStrictMode: true,

  // Optimize production builds
  productionBrowserSourceMaps: false,

  // Headers for performance
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, must-revalidate',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },

  // Redirects for better UX
  async redirects() {
    return [];
  },
};

export default nextConfig;
