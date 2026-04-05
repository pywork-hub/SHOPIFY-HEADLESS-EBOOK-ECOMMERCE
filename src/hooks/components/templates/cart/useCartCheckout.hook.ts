import { useGoogleTagCheckoutStartedEvent } from '@/hooks/events/google/tag/checkout/useGoogleTagCheckoutStartedEvent.hook'
import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export const useCartCheckout = ({ cart }: ICart) => {
	const { replace } = useRouter()

	const [isLoading, setIsLoading] = useState(false)

	const onCheckout = () => {
		setIsLoading(true)

		useGoogleTagCheckoutStartedEvent({ cart })
		// usePinterestCheckoutStartedEvent({ cart })
		// useKlaviyoCheckoutStartedEvent({ cart })

		setTimeout(() => {
			replace(cart.checkoutUrl)
		}, 300)
	}

	return {
		isLoading,
		onCheckout,
	}
}
