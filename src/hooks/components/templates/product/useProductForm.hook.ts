import type { CurrentProductFragment } from '@/__generated__/shopify/shopify'
import { useAddToCart } from '@/hooks/api/cart/useAddToCart.hook'
import { useScroll } from '@/hooks/helpers/scroll/useScroll.hook'
import { useRef, useState } from 'react'

export const useProductForm = () => {
	const formRef = useRef<HTMLDivElement>(null)

	const { addToCart, isLoading } = useAddToCart()

	const [sizeId, setSizeId] = useState('')
	const [isError, setIsError] = useState(false)

	const { scrollTo } = useScroll()

	const addToBag = (product: CurrentProductFragment) => {
		if (product.variants.nodes.length < 2) {
			addToCart(product.variants.nodes[0].id, product)
			return
		}

		if (!sizeId) {
			setIsError(true)

			if (formRef) {
				scrollTo(formRef)
			}

			return
		}

		setIsError(false)
		addToCart(sizeId, product)
	}

	const setSize = (sizeId: string) => {
		setSizeId(sizeId)
		setIsError(false)
	}

	return {
		formRef,
		sizeId,
		addToBag,
		setSize,
		isError,
		isLoading,
	}
}
