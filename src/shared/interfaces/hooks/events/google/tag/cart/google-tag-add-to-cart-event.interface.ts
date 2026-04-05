import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'

export interface IGoogleTagAddToCartEvent extends ICart {
	variantId: string
}
