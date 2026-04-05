export const PUBLIC_ROUTE = {
	HOME: '/',
	COLLECTION: {
		BY_SLUG: (slug: string) => `/collection/${slug}`,
		ALL: '/collection/all',
	},
	PRODUCT: (slug: string) => `/product/${slug}`,
	SEARCH: (query?: string) => `/search?query=${query}`,
	BLOG: {
		EXPLORE: '/blog',
		CATEGORY: (slug: string) => `/blog/category/${slug}`,
		TAG: (slug: string) => `/blog/tag/${slug}`,
		ARTICLE: (slug: string) => `/blog/article/${slug}`,
	},
}

export const SECURE_ROUTE = {
	ACCOUNT: '/account'
}