import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'

export const usePinterestViewedProductEvent = ({
	product,
}: ICurrentProduct) => {
	if (!window.pintrk) {
		return
	}

	window.pintrk('track', 'pagevisit', {
		value: parseFloat(product.priceRange.minVariantPrice.amount),
		currency: 'USD',
		line_items: [
			{
				product_id: product.id,
				product_name: product.title,
				product_price: parseFloat(product.priceRange.minVariantPrice.amount),
			},
		],
	})
}
