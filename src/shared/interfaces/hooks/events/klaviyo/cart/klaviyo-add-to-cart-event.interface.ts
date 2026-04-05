import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'
import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'

export interface IKlaviyoAddToCartEvent extends ICurrentProduct, ICart {}
