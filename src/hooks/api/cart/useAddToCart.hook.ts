import {
	type CurrentProductFragment,
	useAddToCartMutation,
} from '@/__generated__/shopify/shopify'
import { VARIABLE } from '@/base/variable/variable.base'
import { useGoogleTagAddToCartEvent } from '@/hooks/events/google/tag/cart/useGoogleTagAddToCartEvent.hook'
import { CART_ERROR } from '@/notifications/error/cart/cart.error'
import { useCartStore } from '@/store/cart/cart.store'

export const useAddToCart = () => {
	const { cart, setCart, setIsShow } = useCartStore()

	const [addToCartMutation, { loading }] = useAddToCartMutation({
		fetchPolicy: 'no-cache',
		onError: () => {
			setCart(null)
		},
	})

	const addToCart = (variantId: string, product: CurrentProductFragment) => {
		const isExist = cart?.lines.nodes.some(
			(item) => item.merchandise.id === variantId && item.quantity >= 10
		)

		if (isExist) {
			return CART_ERROR.LIMIT()
		}

		addToCartMutation({
			variables: {
				cartId: VARIABLE.CART(cart!.id),
				lines: {
					merchandiseId: variantId,
					quantity: 1,
				},
			},
			onCompleted: ({ cartLinesAdd }) => {
				if (!cartLinesAdd?.cart) {
					setCart(null)
				} else {
					setCart(cartLinesAdd.cart)
					useGoogleTagAddToCartEvent({
						cart: cartLinesAdd.cart,
						variantId,
					})
					// usePinterestAddToCartEvent({
					// 	variantId,
					// 	cart: cartLinesAdd.cart,
					// })
					// useKlaviyoAddToCartEvent({ product, cart: cartLinesAdd.cart })
					setIsShow(true)
				}
			},
		})
	}

	return {
		addToCart,
		isLoading: loading,
	}
}
