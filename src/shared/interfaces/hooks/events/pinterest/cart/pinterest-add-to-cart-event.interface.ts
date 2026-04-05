import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'

export interface IPinterestAddToCartEvent extends ICart {
	variantId: string
}
