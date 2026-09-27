/** @type {import('next').NextConfig} */
const apiBase = (
  process.env.CAREERS_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://127.0.0.1:3000'
).replace(/\/$/, '')

const nextConfig = {
  images: {
    unoptimized: true,
  },
  output: "standalone",
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${apiBase}/api/:path*`,
      },
      {
        source: '/up',
        destination: `${apiBase}/up`,
      },
      {
        source: '/admin',
        destination: 'http://127.0.0.1:3001/admin',
      },
      {
        source: '/admin/:path*',
        destination: 'http://127.0.0.1:3001/admin/:path*',
      },
      {
        source: '/assets/:path*',
        destination: 'http://127.0.0.1:3001/assets/:path*',
      },
    ]
  },
}

export default nextConfig
