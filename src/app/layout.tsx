import type {
	CartFragment,
	MarqueeFragment,
	SearchFragment,
	SocialItemFragment,
} from '@/__generated__/shopify/shopify'
import '@/assets/styles/global.scss'
import {
	BRAND_NAME,
	EMAIL,
	IS_PRODUCTION,
	WEBSITE_URL,
} from '@/base/global/global.base'
import Footer from '@/components/layout/footer/Footer'
import Header from '@/components/layout/header/Header'
import Scripts from '@/components/layout/scripts/Scripts'
import Cookies from '@/components/templates/cookies/Cookies'
import { useMenu } from '@/hooks/api/menu/useMenu.hook'
import { useSettings } from '@/hooks/api/settings/useSettings.hook'
import Provider from '@/providers/Provider'
import { GoogleTagManager } from '@next/third-parties/google'
import type { Metadata } from 'next'
import { unstable_noStore as noStore } from 'next/cache'
import { Montserrat, Roboto } from 'next/font/google'
import type { PropsWithChildren } from 'react'

const montserrat = Montserrat({
	weight: ['400', '500', '600', '700', '900'],
	display: 'swap',
	subsets: ['latin'],
	variable: '--font-montserrat',
	fallback: ['Helvetica', 'Arial'],
})

const roboto = Roboto({
	weight: ['400', '500', '700'],
	display: 'swap',
	subsets: ['latin'],
	variable: '--font-roboto',
	fallback: ['Helvetica', 'Arial'],
})

export const metadata: Metadata = {
	title: BRAND_NAME,
	metadataBase: new URL(WEBSITE_URL),
	openGraph: {
		siteName: BRAND_NAME,
		emails: EMAIL,
		type: 'website',
		locale: 'en_US',
	},
	icons: {
		icon: [
			{
				url: '/favicons/light/favicon.ico',
				type: 'image/x-icon',
				media: '(prefers-color-scheme: light)',
			},
			{
				url: '/favicons/dark/favicon.ico',
				type: 'image/x-icon',
				media: '(prefers-color-scheme: dark)',
			},
		],
		shortcut: [
			{
				url: '/favicons/light/favicon-16x16.png',
				sizes: '16x16',
				type: 'image/png',
				media: '(prefers-color-scheme: light)',
			},
			{
				url: '/favicons/dark/favicon-16x16.png',
				sizes: '16x16',
				type: 'image/png',
				media: '(prefers-color-scheme: dark)',
			},
			{
				url: '/favicons/light/favicon-32x32.png',
				sizes: '32x32',
				type: 'image/png',
				media: '(prefers-color-scheme: light)',
			},
			{
				url: '/favicons/dark/favicon-32x32.png',
				sizes: '32x32',
				type: 'image/png',
				media: '(prefers-color-scheme: dark)',
			},
			{
				url: '/favicons/light/favicon-48x48.png',
				sizes: '48x48',
				type: 'image/png',
				media: '(prefers-color-scheme: light)',
			},
			{
				url: '/favicons/dark/favicon-48x48.png',
				sizes: '48x48',
				type: 'image/png',
				media: '(prefers-color-scheme: dark)',
			},
		],
		apple: [
			{
				url: '/favicons/light/apple-touch-icon.png',
				sizes: '180x180',
				type: 'image/png',
				media: '(prefers-color-scheme: light)',
			},
			{
				url: '/favicons/dark/apple-touch-icon.png',
				sizes: '180x180',
				type: 'image/png',
				media: '(prefers-color-scheme: dark)',
			},
		],
		other: [
			{
				rel: 'manifest',
				url: '/favicons/site.webmanifest',
			},
			{
				url: '/favicons/light/android-chrome-192x192.png',
				sizes: '192x192',
				type: 'image/png',
				media: '(prefers-color-scheme: light)',
			},
			{
				url: '/favicons/dark/android-chrome-192x192.png',
				sizes: '192x192',
				type: 'image/png',
				media: '(prefers-color-scheme: dark)',
			},
			{
				url: '/favicons/light/android-chrome-512x512.png',
				sizes: '512x512',
				type: 'image/png',
				media: '(prefers-color-scheme: light)',
			},
			{
				url: '/favicons/dark/android-chrome-512x512.png',
				sizes: '512x512',
				type: 'image/png',
				media: '(prefers-color-scheme: dark)',
			},
		],
	},
	authors: [{ name: BRAND_NAME, url: WEBSITE_URL }],
	applicationName: BRAND_NAME,
}

export default async function RootLayout({ children }: PropsWithChildren) {
	noStore()

	const { header, footer } = await useMenu()

	const { data } = await useSettings()

	return (
		<html lang="en">
			<body className={`${montserrat.variable} ${roboto.variable}`}>
				<Provider>
					<Header
						menu={header}
						marquee={data.header?.marquee?.reference as MarqueeFragment}
						search={data.search as SearchFragment}
						cart={data.cart as CartFragment}
					/>
					<main>{children}</main>
					<Footer
						menu={footer}
						socialItems={
							(data.settings?.socialItems?.references
								?.nodes as SocialItemFragment[]) || []
						}
					/>
					{data.settings?.cookiesPopup?.value === 'enabled' && <Cookies />}
					<div id="portal" />
				</Provider>
				<Scripts />
				{IS_PRODUCTION && <GoogleTagManager gtmId="GTM-NHHXBCD8" />}
			</body>
		</html>
	)
}
