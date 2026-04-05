import {
	useCartQuery,
	useCreateCartMutation,
} from '@/__generated__/shopify/shopify'
import { VARIABLE } from '@/base/variable/variable.base'
import { EnumCookie } from '@/shared/enums/cookie/cookie.enum'
import { useCartStore } from '@/store/cart/cart.store'
import Cookies from 'js-cookie'
import { useEffect, useState } from 'react'

export const useCreateCart = () => {
	const { setCart } = useCartStore()

	const [cartId, setCartId] = useState<string | null>(
		Cookies.get(EnumCookie.CART) || null
	)

	const [isEmptyCart, setIsEmptyCart] = useState(true)

	useCartQuery({
		fetchPolicy: 'no-cache',
		skip: !cartId,
		variables: {
			cartId: VARIABLE.CART(cartId as string),
		},
		onCompleted: ({ cart }) => {
			if (!cart) {
				setCart(null)
				setCartId(null)
				setIsEmptyCart(true)
			} else {
				setCart(cart)
				setIsEmptyCart(false)
			}
		},
		onError: () => {
			setCart(null)
			setCartId(null)
			setIsEmptyCart(true)
		},
	})

	const [createCartMutation] = useCreateCartMutation()

	useEffect(() => {
		if (isEmptyCart && !cartId) {
			createCartMutation({
				fetchPolicy: 'no-cache',
				onCompleted: ({ cartCreate }) => {
					const newCartId = cartCreate?.cart?.id

					if (newCartId) {
						const cleanId = newCartId.split('/').pop()
						if (!cleanId) return

						Cookies.set(EnumCookie.CART, cleanId, { expires: 366 })
						setCartId(cleanId)
						setIsEmptyCart(false)
					} else {
						setCart(null)
						setCartId(null)
					}
				},
				onError: () => {
					setCart(null)
					setCartId(null)
				},
			})
		}
	}, [isEmptyCart, cartId, createCartMutation])
}
