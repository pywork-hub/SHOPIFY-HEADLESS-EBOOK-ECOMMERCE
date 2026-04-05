import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	experimental: {
		optimizePackageImports: [
			'@apollo/client',
			'graphql',
			'js-cookie',
			'zustand',
			'react-hot-toast',
		],
	},
	trailingSlash: false,
	reactStrictMode: true,
	poweredByHeader: false,
	// images: {
	// 	remotePatterns: [
	// 		{
	// 			protocol: 'https',
	// 			hostname: 'cdn.shopify.com',
	// 		},
	// 	],
	// 	qualities: [100, 75],
	// 	imageSizes: [100, 160, 270, 700, 1250],
	// 	formats: ['image/avif', 'image/webp'],
	// 	minimumCacheTTL: 60,
	// },
	env: {
		ENV: process.env.APP_ENV,
		CLIENT_URL: process.env.NEXT_APP_URL,
		SHOPIFY_GRAPHQL_URL: process.env.SHOPIFY_GRAPHQL_URL,
		SHOPIFY_TOKEN: process.env.SHOPIFY_TOKEN,
	},
}

export default nextConfig
