import type {
	CurrentProductFragment,
	CurrentProductQuery,
	ProductFragment,
	ProductsQuery,
} from '@/__generated__/shopify/shopify'
import type { IClassName } from '../../common/class-name/class-name.interface'

export interface IProducts {
	products: ProductsQuery['products']['nodes']
	isMore: boolean
}

export interface IProduct extends IClassName {
	product: ProductFragment
	close?: () => void
}

export interface ICurrentProduct extends IClassName {
	product: CurrentProductFragment
}

export interface ICurrentProductSchema
	extends Omit<
		NonNullable<CurrentProductQuery['product']>,
		'sliders' | 'content'
	> {}
