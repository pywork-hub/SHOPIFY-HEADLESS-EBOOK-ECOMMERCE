import type { SliderFragment } from '@/__generated__/shopify/shopify'

export interface IBlogCollections {
	collections: NonNullable<
		NonNullable<SliderFragment['blog']>['references']
	>['nodes']
}
