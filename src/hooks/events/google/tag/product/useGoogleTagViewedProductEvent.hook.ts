import { WEBSITE_URL } from '@/base/global/global.base'
import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'
import { sendGTMEvent } from '@next/third-parties/google'
import { useEffect } from 'react'

export const useGoogleTagViewedProductEvent = ({
	product,
}: ICurrentProduct) => {
	useEffect(() => {
		sendGTMEvent({
			event: 'view_item',
			currency: 'USD',
			value: parseFloat(product.priceRange.minVariantPrice.amount),
			page_url: `${WEBSITE_URL}/product/${product.handle}`,
			items: [
				{
					item_id: product.id,
					item_name: product.title,
					price: parseFloat(product.priceRange.minVariantPrice.amount),
					format: product.format?.reference?.label?.value,
				},
			],
		})
	}, [product])
}
