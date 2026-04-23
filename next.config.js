/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'api.qrserver.com',
            },
            {
                protocol: 'https',
                hostname: 'avatar.iran.liara.run',
            }
        ],
    },
    experimental: {
        serverComponentsExternalPackages: ['better-sqlite3', 'bcryptjs'],
    }
}

module.exports = nextConfig