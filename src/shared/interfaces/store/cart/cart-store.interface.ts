import type { CartQuery } from '@/__generated__/shopify/shopify'

export interface ICart {
	cart: NonNullable<CartQuery['cart']>
}

export interface ICartStore {
	isShow: boolean
	cart: NonNullable<CartQuery['cart']> | null
	count: number
	setIsShow: (isShow: boolean) => void
	setCart: (cart: NonNullable<CartQuery['cart']> | null) => void
}
