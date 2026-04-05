import { useCreateCart } from '@/hooks/api/cart/useCreateCart.hook'
import type { FC } from 'react'

const CartProvider: FC = () => {
	useCreateCart()

	return null
}

export default CartProvider
