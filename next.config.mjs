const firebaseHosting = process.env.NEXT_PUBLIC_FIREBASE_HOSTING === '1'

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: 'security',
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['192.168.4.24'],
  ...(firebaseHosting ? {
    output: 'export',
    trailingSlash: true,
    // Public routes use .tsx; the local editor and its API entry points use .ts.
    pageExtensions: ['tsx'],
  } : {
    async headers() {
      return [
        {
          source: '/media/rooms/html/:path*',
          // Keep uploaded pages isolated when opened directly, too.
          headers: [{ key: 'Content-Security-Policy', value: 'sandbox allow-scripts' }],
        },
      ]
    },
    async rewrites() {
      return [
        { source: '/editlive.html', destination: '/editlive' }, // the editor also answers to an .html address
      ]
    },
  }),
}

export default nextConfig
