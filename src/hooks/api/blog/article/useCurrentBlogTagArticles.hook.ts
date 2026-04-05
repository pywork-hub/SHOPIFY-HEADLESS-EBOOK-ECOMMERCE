import {
	type ArticleFragment,
	CurrentBlogTagArticlesDocument,
	type CurrentBlogTagArticlesQuery,
	type CurrentBlogTagArticlesQueryVariables,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { IBlogTagArticlesHook } from '@/shared/interfaces/hooks/api/blog/article/article.interface'
import { useState } from 'react'

export const useCurrentBlogTagArticles = ({
	slug,
	initialArticles,
	pageInfo,
}: IBlogTagArticlesHook) => {
	const [articles, setArticles] = useState<ArticleFragment[]>(initialArticles)
	const [pagination, setPagination] = useState(pageInfo)
	const [isLoading, setIsLoading] = useState(false)

	const getMore = async () => {
		setIsLoading(true)

		const { data } = await apolloClient.query<
			CurrentBlogTagArticlesQuery,
			CurrentBlogTagArticlesQueryVariables
		>({
			query: CurrentBlogTagArticlesDocument,
			variables: {
				slug,
				take: 12,
				after: pagination.endCursor,
			},
		})

		const articles = data.tag?.articles?.references?.nodes
		const pageInfo = data.tag?.articles?.references?.pageInfo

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
