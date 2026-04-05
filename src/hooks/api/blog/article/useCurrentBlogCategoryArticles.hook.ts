import {
	type ArticleFragment,
	CurrentBlogCategoryArticlesDocument,
	type CurrentBlogCategoryArticlesQuery,
	type CurrentBlogCategoryArticlesQueryVariables,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { IBlogCategoryArticlesHook } from '@/shared/interfaces/hooks/api/blog/article/article.interface'
import { useState } from 'react'

export const useCurrentBlogCategoryArticles = ({
	slug,
	initialArticles,
	pageInfo,
}: IBlogCategoryArticlesHook) => {
	const [articles, setArticles] = useState<ArticleFragment[]>(initialArticles)
	const [pagination, setPagination] = useState(pageInfo)
	const [isLoading, setIsLoading] = useState(false)

	const getMore = async () => {
		setIsLoading(true)

		const { data } = await apolloClient.query<
			CurrentBlogCategoryArticlesQuery,
			CurrentBlogCategoryArticlesQueryVariables
		>({
			query: CurrentBlogCategoryArticlesDocument,
			variables: {
				slug,
				take: 12,
				after: pagination.endCursor,
			},
		})

		const articles = data.category?.articles?.references?.nodes
		const pageInfo = data.category?.articles?.references?.pageInfo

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
