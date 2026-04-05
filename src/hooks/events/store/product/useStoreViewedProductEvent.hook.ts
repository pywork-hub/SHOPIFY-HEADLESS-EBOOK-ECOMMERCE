import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'
import { useHistoryStore } from '@/store/history/history.store'
import { replaceImageSize } from '@/utils/helpers/replace-image-size/replace-image-size.util'

export const useStoreViewedProductEvent = ({ product }: ICurrentProduct) => {
	const { add } = useHistoryStore()

	add({
		name: product.title,
		slug: product.handle,
		imagePath: replaceImageSize(product.images.nodes[0].url, '200x200'),
	})
}
