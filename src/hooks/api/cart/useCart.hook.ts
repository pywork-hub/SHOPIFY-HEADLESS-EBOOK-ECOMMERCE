import {
	useRemoveFromCartMutation,
	useUpdateCartQuantityMutation,
} from '@/__generated__/shopify/shopify'
import { VARIABLE } from '@/base/variable/variable.base'
import { useCartStore } from '@/store/cart/cart.store'

export const useCart = () => {
	const { setCart, cart, count, isShow, setIsShow } = useCartStore()

	const [removeFromCartMutation, { loading: isLoadingRemove }] =
		useRemoveFromCartMutation({
			fetchPolicy: 'no-cache',
			onError: () => {
				setCart(null)
			},
		})

	const [updateCartQuantityMutation, { loading: isLoadingUpdate }] =
		useUpdateCartQuantityMutation({
			fetchPolicy: 'no-cache',
			onError: () => {
				setCart(null)
			},
		})

	const remove = (id: string) =>
		removeFromCartMutation({
			variables: {
				cartId: VARIABLE.CART(cart!.id),
				lines: [id],
			},
			onCompleted: ({ cartLinesRemove }) => {
				if (!cartLinesRemove?.cart) {
					setCart(null)
				} else {
					setCart(cartLinesRemove.cart)
				}
			},
		})

	const update = (id: string, quantity: number) =>
		updateCartQuantityMutation({
			variables: {
				cartId: VARIABLE.CART(cart!.id),
				lines: [
					{
						id,
						quantity,
					},
				],
			},
			onCompleted: ({ cartLinesUpdate }) => {
				if (!cartLinesUpdate?.cart) {
					setCart(null)
				} else {
					setCart(cartLinesUpdate.cart)
				}
			},
		})

	return {
		cart,
		count,
		isShow,
		setIsShow,
		remove,
		update,
		isLoading: isLoadingRemove || isLoadingUpdate,
	}
}
