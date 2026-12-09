import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      { source: '/the-hall', destination: '/events#the-hall', permanent: true },
      { source: '/lounge-and-dining', destination: '/restaurant', permanent: true },
    ];
  },
};
export default nextConfig;
