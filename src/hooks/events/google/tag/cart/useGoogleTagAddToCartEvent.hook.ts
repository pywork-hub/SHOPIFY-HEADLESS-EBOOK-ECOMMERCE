import type { IGoogleTagAddToCartEvent } from '@/shared/interfaces/hooks/events/google/tag/cart/google-tag-add-to-cart-event.interface'
import { sendGTMEvent } from '@next/third-parties/google'

export const useGoogleTagAddToCartEvent = ({
	cart,
	variantId,
}: IGoogleTagAddToCartEvent) => {
	const line = cart.lines.nodes.find(
		(line) => line.merchandise.id === variantId
	)

	if (!line) {
		return
	}

	const product = line.merchandise.product

	const variant = line.merchandise.selectedOptions
		.filter((opt) => opt.value !== 'Default Title')
		.map((opt) => opt.value)
		.join(' | ')

	sendGTMEvent({
		event: 'add_to_cart',
		currency: 'USD',
		value: parseFloat(product.priceRange.minVariantPrice.amount),
		items: [
			{
				item_id: product.id,
				item_name: product.title,
				quantity: 1,
				size: variant,
				format: product.format?.reference?.label?.value,
			},
		],
	})
}
