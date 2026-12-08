import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/projects/besterra-group', destination: '/projects/foodhub', permanent: true },
      { source: '/ar/projects/besterra-group', destination: '/ar/projects/foodhub', permanent: true },
      { source: '/projects/food-hub', destination: '/projects/foodhub', permanent: true },
      { source: '/ar/projects/food-hub', destination: '/ar/projects/foodhub', permanent: true },
      { source: '/projects/holme-engineering', destination: '/projects/medinex-ai-health-app', permanent: true },
      { source: '/ar/projects/holme-engineering', destination: '/ar/projects/medinex-ai-health-app', permanent: true },
      { source: '/projects/trainer-os', destination: '/projects/pdf-banao', permanent: true },
      { source: '/ar/projects/trainer-os', destination: '/ar/projects/pdf-banao', permanent: true },
      { source: '/projects/cureway', destination: '/projects/click2play-game', permanent: true },
      { source: '/ar/projects/cureway', destination: '/ar/projects/click2play-game', permanent: true },
      { source: '/projects/devaura', destination: '/projects/pureharvest-farms', permanent: true },
      { source: '/ar/projects/devaura', destination: '/ar/projects/pureharvest-farms', permanent: true },
      { source: '/projects/pure-harvest-farms', destination: '/projects/pureharvest-farms', permanent: true },
      { source: '/ar/projects/pure-harvest-farms', destination: '/ar/projects/pureharvest-farms', permanent: true },
      { source: '/projects/select-ai', destination: '/projects/github-analytics', permanent: true },
      { source: '/ar/projects/select-ai', destination: '/ar/projects/github-analytics', permanent: true },
      { source: '/projects/nexus-social', destination: '/projects/staynest', permanent: true },
      { source: '/ar/projects/nexus-social', destination: '/ar/projects/staynest', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/fonts/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
