import { CurrentCollectionProductsQuery } from '@/__generated__/shopify/shopify'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export interface ICurrentCollectionProductsHook extends ISlug {
	catalog: NonNullable<CurrentCollectionProductsQuery['collection']>['products']
}
