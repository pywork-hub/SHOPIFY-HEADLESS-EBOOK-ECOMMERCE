import { useSitemap } from '@/hooks/api/sitemap/useSitemap.hook'
import { unstable_noStore as noStore } from 'next/cache'

export default async function sitemap() {
	noStore()

	const { sitemap } = await useSitemap()

	return sitemap
}
