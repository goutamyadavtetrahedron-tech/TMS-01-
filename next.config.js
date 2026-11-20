/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {}, // Provide an empty object
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.pixabay.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
    minimumCacheTTL: 1500000,
  },
  async redirects() {
    return [
      {
        source: '/dojo-training-center-new',
        destination: '/dojo-training-center',
        permanent: true,
      },
      {
        source: '/service-details',
        destination: '/manufacturing-operational-excellence-consulting',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/manufacturing-operational-excellence-consulting',
        permanent: true,
      },
      {
        source: '/project-details',
        destination: '/case-studies',
        permanent: true,
      },
      {
        source: '/projects',
        destination: '/case-studies',
        permanent: true,
      },
      {
        source: '/blog-details',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/pricing',
        destination: '/contact-us',
        permanent: true,
      },
      {
        source: '/gallery',
        destination: '/case-studies',
        permanent: true,
      },
      {
        source: '/blog/:slug',
        destination: '/:slug',
        permanent: true,
      },
      // WordPress Legacy Query Redirects
      {
        source: '/',
        has: [{ type: 'query', key: 'page_id', value: '23985' }],
        destination: '/iso-certification-consultants',
        permanent: true,
      },
      {
        source: '/',
        has: [{ type: 'query', key: 'page_id', value: '25434' }],
        destination: '/iso-certification-consultants',
        permanent: true,
      },
      {
        source: '/',
        has: [{ type: 'query', key: 'page_id', value: '12632' }],
        destination: '/corporate-training-companies/technical-trainings',
        permanent: true,
      },
      {
        source: '/',
        has: [{ type: 'query', key: 'page_id', value: '12063' }],
        destination: '/corporate-training-companies/strategic-training',
        permanent: true,
      },
      {
        source: '/',
        has: [{ type: 'query', key: 'page_id', value: '12379' }],
        destination: '/corporate-training-companies/behavioural-training',
        permanent: true,
      },
      {
        source: '/',
        has: [{ type: 'query', key: 'page_id', value: '13155' }],
        destination: '/corporate-training-companies/behavioural-training',
        permanent: true,
      },
    ];
  },
}

module.exports = nextConfig
