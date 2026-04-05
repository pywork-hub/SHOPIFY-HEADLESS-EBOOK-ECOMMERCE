import {
	type CurrentBlogTagSeoQuery,
	type CurrentBlogTagSeoQueryVariables,
	CurrentBlogTagSeoDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentBlogTagSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentBlogTagSeoQuery,
		CurrentBlogTagSeoQueryVariables
	>({
		query: CurrentBlogTagSeoDocument,
		variables: { slug },
	})

	return {
		seo: data.tag?.seo?.reference,
	}
}
