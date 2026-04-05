import type { IKlaviyoAddToCartEvent } from '@/shared/interfaces/hooks/events/klaviyo/cart/klaviyo-add-to-cart-event.interface'

export const useKlaviyoAddToCartEvent = ({
	product,
	cart,
}: IKlaviyoAddToCartEvent) => {
	// window._learnq.push("Added to Cart", {
	// 	"$value": Number(product.priceRange.minVariantPrice.amount),
	//   "AddedItemProductName": product.title,
	//   "AddedItemProductID": product.id,
	//   "AddedItemImageURL": product.images.edges[0].node.transformedSrc,
	//   "AddedItemURL": PUBLIC_ROUTE.PRODUCT(product.handle),
	//   "AddedItemPrice": product.priceRange.minVariantPrice.amount,
	//   "AddedItemQuantity": 1,
	// 	...(cart && {
	// 		"CheckoutURL": cart.checkoutUrl,
	// 		"Items": cart.lines.edges.map(({node: item}) => ({
	// 			"ProductID": item.merchandise.product.id,
	//       "ProductName": item.merchandise.product.title,
	//       "Quantity": item.quantity,
	//       "ItemPrice": item.merchandise.product.priceRange.minVariantPrice.amount,
	//       "RowTotal": item.quantity * item.merchandise.product.priceRange.minVariantPrice.amount,
	//       "ProductURL": PUBLIC_ROUTE.PRODUCT(item.merchandise.product.handle),
	//       "ImageURL": item.merchandise.product.images.edges[0].node.transformedSrc,
	// 		}))
	// 	}),
	// });
}
