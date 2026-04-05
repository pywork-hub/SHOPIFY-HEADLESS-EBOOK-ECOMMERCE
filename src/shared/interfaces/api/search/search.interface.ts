import type { SearchProductsQuery } from '@/__generated__/shopify/shopify'
import type { IQuery } from '../../common/param/param.interface'

export interface ICurrentSearch extends IQuery {
	catalog: SearchProductsQuery['products']
}
