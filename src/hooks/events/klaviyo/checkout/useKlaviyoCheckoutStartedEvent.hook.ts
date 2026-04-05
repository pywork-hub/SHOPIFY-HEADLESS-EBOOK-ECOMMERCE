import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'

export const useKlaviyoCheckoutStartedEvent = ({ cart }: ICart) => {
	// window._learnq.push("Started Checkout", {
	//   "$event_id": `${cart.id}_${Math.floor(Date.now() / 1000)}`,
	//   "$value": Number(cart.cost.totalAmount.amount),
	//   "CheckoutURL": cart.checkoutUrl,
	//   "Items": cart.lines.edges.map(({ node: item }) => ({
	// 		"ProductID": item.merchandise.product.id,
	//     "ProductName": item.merchandise.product.title,
	//     "Quantity": item.quantity,
	//     "ItemPrice": item.merchandise.product.priceRange.minVariantPrice.amount,
	//     "RowTotal": item.quantity * item.merchandise.product.priceRange.minVariantPrice.amount,
	//     "ProductURL": PUBLIC_ROUTE.PRODUCT(item.merchandise.product.handle),
	//     "ImageURL": item.merchandise.product.images.edges[0].node.transformedSrc,
	// 	}))
	// });
}
