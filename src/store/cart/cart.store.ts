import { useToggleScrollBar } from '@/hooks/helpers/toggle-scrollbar/useToggleScrollBar.hook'
import { EnumCookie } from '@/shared/enums/cookie/cookie.enum'
import type { ICartStore } from '@/shared/interfaces/store/cart/cart-store.interface'
import Cookies from 'js-cookie'
import { create } from 'zustand'

export const useCartStore = create<ICartStore>((set) => ({
	isShow: false,
	cart: null,
	count: 0,
	setIsShow: (isShow) => {
		useToggleScrollBar(isShow)

		set({
			isShow,
		})
	},
	setCart: (cart) => {
		if (!cart) {
			Cookies.remove(EnumCookie.CART)

			set({
				cart: null,
				count: 0,
			})

			return
		}

		const cartId = cart.id.split('/').pop()

		if (!cartId) return

		Cookies.set(EnumCookie.CART, cartId, { expires: 366 })

		set({
			cart: {
				...cart,
				id: cartId,
			},
			count: cart.lines.nodes.reduce((sum, line) => sum + line.quantity, 0),
		})
	},
}))
