import type { CartQuery } from '@/__generated__/shopify/shopify'
import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'

export interface ICartBar extends ICart {
	threshold: number
}

export interface ICartCost {
	cost: NonNullable<CartQuery['cart']>['cost']
}

export interface ICartItems {
	items: NonNullable<CartQuery['cart']>['lines']['nodes']
	update: (itemId: string, quantity: number) => void
	remove: (itemId: string) => void
}
