import {
	type ArticleFragment,
	BlogPageArticlesDocument,
	type BlogPageArticlesQuery,
	type BlogPageArticlesQueryVariables,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { IBlogArticlesHook } from '@/shared/interfaces/hooks/api/blog/article/article.interface'
import { useState } from 'react'

export const useBlogPageArticles = ({
	initialArticles,
	pageInfo,
}: IBlogArticlesHook) => {
	const [articles, setArticles] = useState<ArticleFragment[]>(initialArticles)
	const [pagination, setPagination] = useState(pageInfo)
	const [isLoading, setIsLoading] = useState(false)

	const getMore = async () => {
		setIsLoading(true)

		const { data } = await apolloClient.query<
			BlogPageArticlesQuery,
			BlogPageArticlesQueryVariables
		>({
			query: BlogPageArticlesDocument,
			variables: {
				take: 12,
				after: pagination.endCursor,
				sort: 'updated_at',
			},
		})

		const articles = data.articles.nodes
		const pageInfo = data.articles.pageInfo

		setIsLoading(false)

		if (!articles || !pageInfo) return

		setArticles((prev) => [...prev, ...(articles as ArticleFragment[])])
		setPagination(pageInfo as any)
	}

	return {
		pagination,
		articles,
		isLoading,
		getMore,
	}
}
