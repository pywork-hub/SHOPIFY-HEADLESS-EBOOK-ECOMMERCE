import type { IBlogCollections } from '@/shared/interfaces/metaobjects/blog/collection/collection.interface'
import { useState } from 'react'

export const useBlog = ({ collections }: IBlogCollections) => {
	const [slug, setSlug] = useState(collections?.[0].handle)

	const articles =
		collections.find((collection) => collection.handle === slug)?.articles
			?.references?.nodes || []

	return {
		slug,
		setSlug,
		articles,
	}
}
