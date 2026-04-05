import type {
	CurrentProductQuery,
	ProductsQuery,
} from '@/__generated__/shopify/shopify'
import type { NonEmpty } from '../../common/non-empty/non-empty.type'

export type TypeProduct = ProductsQuery['products']['nodes'][0]

export type TypeCurrentProduct = NonNullable<CurrentProductQuery['product']>

export type TypeProductColor = NonEmpty<
	NonNullable<
		NonNullable<TypeCurrentProduct['colors']>['references']
	>['nodes'][0]
>
