import {
	type CurrentBlogCategorySeoQuery,
	type CurrentBlogCategorySeoQueryVariables,
	CurrentBlogCategorySeoDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentBlogCategorySeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentBlogCategorySeoQuery,
		CurrentBlogCategorySeoQueryVariables
	>({
		query: CurrentBlogCategorySeoDocument,
		variables: { slug },
	})

	return {
		seo: data.category?.seo?.reference,
	}
}
