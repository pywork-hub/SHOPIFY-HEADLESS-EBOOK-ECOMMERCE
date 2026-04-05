import {
	type CurrentBlogArticleSeoQuery,
	type CurrentBlogArticleSeoQueryVariables,
	CurrentBlogArticleSeoDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentBlogArticleSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentBlogArticleSeoQuery,
		CurrentBlogArticleSeoQueryVariables
	>({
		query: CurrentBlogArticleSeoDocument,
		variables: { slug },
	})

	return {
		seo: data.article?.seo?.reference,
	}
}
