import type { IPinterestAddToCartEvent } from '@/shared/interfaces/hooks/events/pinterest/cart/pinterest-add-to-cart-event.interface'

export const usePinterestAddToCartEvent = ({
	variantId,
	cart,
}: IPinterestAddToCartEvent) => {
	if (!window.pintrk) {
		return
	}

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

	window.pintrk('track', 'addtocart', {
		value: parseFloat(product.priceRange.minVariantPrice.amount),
		currency: 'USD',
		line_items: [
			{
				product_id: product.id,
				product_variant_id: line.merchandise.id,
				product_name: product.title,
				product_variant: variant
					? `${product.format?.reference?.label?.value} | ${variant}`
					: undefined,
				product_price: parseFloat(product.priceRange.minVariantPrice.amount),
				product_quantity: 1,
			},
		],
	})
}
