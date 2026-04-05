import {
	type CurrentBlogCategoryQuery,
	type CurrentBlogCategoryQueryVariables,
	CurrentBlogCategoryDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentBlogCategory = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentBlogCategoryQuery,
		CurrentBlogCategoryQueryVariables
	>({
		query: CurrentBlogCategoryDocument,
		variables: {
			slug,
			take: 12,
		},
	})
	
	return {
		category: data.category,
	}
}
