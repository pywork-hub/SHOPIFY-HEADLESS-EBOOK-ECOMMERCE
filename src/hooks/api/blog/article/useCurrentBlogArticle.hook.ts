import {
	type CurrentBlogArticleQuery,
	type CurrentBlogArticleQueryVariables,
	CurrentBlogArticleDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentBlogArticle = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentBlogArticleQuery,
		CurrentBlogArticleQueryVariables
	>({
		query: CurrentBlogArticleDocument,
		variables: {
			slug,
			take: 3,
		},
	})

	return {
		article: data.article,
	}
}
