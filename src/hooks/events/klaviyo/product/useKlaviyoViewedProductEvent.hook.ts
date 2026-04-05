import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'

export const useKlaviyoViewedProductEvent = ({ product }: ICurrentProduct) => {
	// useEffect(() => {
	// 	const interval = setInterval(() => {
	// 		if (klaviyo) {
	// 			const payload = {
	// 				ProductName: product.title,
	// 				ProductID: product.id,
	// 				ImageURL: product.images.edges[0].node.transformedSrc,
	// 				URL: PUBLIC_ROUTE.PRODUCT(product.handle),
	// 				Price: product.priceRange.minVariantPrice.amount,
	// 				CompareAtPrice: product.compareAtPriceRange.minVariantPrice.amount,
	// 			}
	// 			console.log('📦 Klaviyo Viewed Product Event:', payload)
	// 			klaviyo.track('Viewed Product', payload)
	// 			clearInterval(interval)
	// 		}
	// 	}, 300)
	// 	return () => clearInterval(interval)
	// }, [product])
}
