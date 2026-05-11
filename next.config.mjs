/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dull-green-gusjne6tl1.edgeone.app',
      },
      {
        protocol: 'https',
        hostname: 'inevitable-lavender-maezii6tjz.edgeone.app',
      },
      {
        protocol: 'https',
        hostname: 'mushy-lavender-2oadxtslxj.edgeone.app',
      },
      {
        protocol: 'https',
        hostname: 'surprising-blush-hqst2n9rqh.edgeone.app',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
      },
      {
        protocol: 'https',
        hostname: 'play-lh.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'static.tradingview.com',
      },
      {
        protocol: 'https',
        hostname: 'sf16-va.tiktokcdn.com',
      },
    ],
  },
}

export default nextConfig
