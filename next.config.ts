import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	images: {
		minimumCacheTTL: 60 * 60 * 24,
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'eccdn.com.au',
			},
			{
				protocol: 'https',
				hostname: 'demo.eccdn.com.au',
			},
			{
				protocol: 'https',
				hostname: 'images.unsplash.com',
			},
			{
				protocol: 'https',
				hostname: 'dinnerdeal.backendless.com',
			},
		],
	},
}

export default nextConfig
