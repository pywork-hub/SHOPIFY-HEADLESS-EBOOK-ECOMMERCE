import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'

export const usePinterestCheckoutStartedEvent = ({ cart }: ICart) => {
	if (!window.pintrk) {
		return
	}

	window.pintrk('track', 'checkout', {
		value: parseFloat(cart.cost.totalAmount.amount),
		currency: 'USD',
		line_items: cart.lines.nodes.map((line) => {
			const product = line.merchandise.product

			const variant = line.merchandise.selectedOptions
				.filter((opt) => opt.value !== 'Default Title')
				.map((opt) => opt.value)
				.join(' | ')

			return {
				product_id: product.id,
				product_variant_id: line.merchandise.id,
				product_name: product.title,
				product_variant: variant
					? `${product.format?.reference?.label?.value} | ${variant}`
					: undefined,
				product_price: parseFloat(product.priceRange.minVariantPrice.amount),
				product_quantity: line.quantity,
			}
		}),
	})
}
