import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'

export interface IProduct extends ICurrentProduct {
	isPage?: boolean
}
