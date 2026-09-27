/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  output: "standalone",
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://127.0.0.1:3001/api/:path*',
      },
      {
        source: '/up',
        destination: 'http://127.0.0.1:3001/up',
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
