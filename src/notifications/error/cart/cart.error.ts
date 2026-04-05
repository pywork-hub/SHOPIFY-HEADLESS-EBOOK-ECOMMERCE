import toast from 'react-hot-toast'

export const CART_ERROR = {
	LIMIT: () =>
		toast.error(
			"You can't add more than 10 units of this product to your bag."
		),
}
