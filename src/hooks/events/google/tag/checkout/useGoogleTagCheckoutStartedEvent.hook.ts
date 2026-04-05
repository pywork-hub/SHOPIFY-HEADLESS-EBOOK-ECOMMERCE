import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'
import { sendGTMEvent } from '@next/third-parties/google'

export const useGoogleTagCheckoutStartedEvent = ({ cart }: ICart) => {
	sendGTMEvent({
		event: 'begin_checkout',
		currency: 'USD',
		value: parseFloat(cart.cost.totalAmount.amount),
		items: cart.lines.nodes.map((node) => {
			const product = node.merchandise.product

			const variant = node.merchandise.selectedOptions
				.filter((opt) => opt.value !== 'Default Title')
				.map((opt) => opt.value)
				.join(' | ')

			return {
				item_id: product.id,
				item_name: product.title,
				quantity: node.quantity,
				size: variant,
				format: product.format?.reference?.label?.value,
			}
		}),
	})
}
