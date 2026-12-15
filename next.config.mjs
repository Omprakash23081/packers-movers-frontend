/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  async redirects() {
    return [
      { source: '/house-shifting-in-wadi-nagpur', destination: '/house-shifting-wadi-nagpur', permanent: true },
      { source: '/blog/nagpur-to-pune-shifting-guide', destination: '/blog/nagpur-to-pune-relocation-guide', permanent: true },
      { source: '/packers-movers-:place', destination: '/packers-and-movers-:place', permanent: true },
      { source: '/home-shifting-:place', destination: '/house-shifting-:place', permanent: true },
      { source: '/:service-banaras', destination: '/:service-varanasi', permanent: true },
      { source: '/banaras-to-:route', destination: '/varanasi-to-:route', permanent: true },
      { source: '/:origin-to-banaras-:service', destination: '/:origin-to-varanasi-:service', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
