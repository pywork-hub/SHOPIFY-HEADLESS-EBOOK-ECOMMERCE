import {
	SitemapDocument,
	type SitemapQuery,
	type SitemapQueryVariables,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import { WEBSITE_URL } from '@/base/global/global.base'
import type { TypeFile } from '@/shared/types/metaobjects/common/common.type'
import type { MetadataRoute } from 'next'

export const useSitemap = async () => {
	const { data } = await apolloClient.query<
		SitemapQuery,
		SitemapQueryVariables
	>({
		query: SitemapDocument,
	})

	const homePage = {
		url: WEBSITE_URL,
		lastModified: new Date().toISOString(),
		changeFrequency: 'daily',
		priority: 1.0,
	}

	const blogPage = {
		url: `${WEBSITE_URL}/blog`,
		lastModified: new Date().toISOString(),
		changeFrequency: 'daily',
		priority: 0.75,
	}

	const products = data.products.nodes.map((product) => ({
		url: `${WEBSITE_URL}/product/${product.handle}`,
		lastModified: product.updatedAt,
		changeFrequency: 'daily',
		priority: 0.95,
		images: product.images?.nodes?.map((image) => image.url),
	})) as MetadataRoute.Sitemap

	const collections = data.collections.nodes.map((collection) => ({
		url: `${WEBSITE_URL}/collection/${collection.handle}`,
		lastModified: collection.updatedAt,
		changeFrequency: 'daily',
		priority: 0.9,
		...(collection.image?.url && { images: [collection.image.url] }),
	})) as MetadataRoute.Sitemap

	const categories = data.categories.nodes.map((category) => ({
		url: `${WEBSITE_URL}/blog/category/${category.handle}`,
		lastModified: category.updatedAt,
		changeFrequency: 'daily',
		priority: 0.8,
	})) as MetadataRoute.Sitemap

	const tags = data.tags.nodes.map((tag) => ({
		url: `${WEBSITE_URL}/blog/tag/${tag.handle}`,
		lastModified: tag.updatedAt,
		changeFrequency: 'daily',
		priority: 0.8,
	})) as MetadataRoute.Sitemap

	// const policies = data.policies.nodes.map((policy) => ({
	// 	url: `${WEBSITE_URL}/policy/${policy.handle}`,
	// 	lastModified: policy.updatedAt,
	// 	changeFrequency: 'weekly',
	// 	priority: 0.5,
	// })) as MetadataRoute.Sitemap

	const pages = data.pages.nodes
		.filter((page) => page.priority?.value !== 'noindex')
		.map((page) => {
			const rawPriority = page.priority?.value
			const priority = rawPriority ? parseFloat(rawPriority) : 0.5

			return {
				url: `${WEBSITE_URL}/${page.handle}`,
				lastModified: page.updatedAt,
				changeFrequency: page.frequency?.value || 'weekly',
				priority: isNaN(priority) ? 0.5 : priority,
			}
		}) as MetadataRoute.Sitemap

	const articles = data.articles.nodes.map((article) => {
		const images: string[] = []
		const poster = article.poster?.reference as TypeFile
		const banner = article.banner?.reference as TypeFile

		if (poster.image) {
			images.push(poster.image.url)
		} else if (banner.image) {
			images.push(banner.image.url)
		}

		return {
			url: `${WEBSITE_URL}/blog/article/${article.handle}`,
			lastModified: article.updatedAt,
			changeFrequency: 'daily',
			priority: 0.85,
			images,
		}
	}) as MetadataRoute.Sitemap

	return {
		sitemap: [
			homePage,
			blogPage,
			...products,
			...collections,
			...categories,
			...tags,
			...articles,
			// ...policies,
			...pages,
		],
	}
}
