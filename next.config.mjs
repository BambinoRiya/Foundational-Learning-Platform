/** @type {import('next').NextConfig} */

// English pages live at /about and French pages at /fr/about.
// Both are rendered from app/[lang], so English addresses are mapped to /en here.
const pages = [
  '/about',
  '/regions',
  '/regions/northwest',
  '/regions/centre',
  '/evidence-hub',
  '/data-hub',
  '/reports',
  '/reports/:slug',
  '/gallery',
  '/get-involved',
]

const nextConfig = {
  // Hide the round "N" badge Next.js shows in the corner of the local preview.
  // It never appears on the live site; build errors still show as an overlay.
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: import.meta.dirname,
  },
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
      { source: '/evidence', destination: '/evidence-hub', permanent: true },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/en' },
        ...pages.map((page) => ({ source: page, destination: `/en${page}` })),
      ],
    }
  },
}

export default nextConfig
