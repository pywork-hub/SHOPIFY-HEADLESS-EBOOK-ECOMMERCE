import {
	type CurrentCollectionProductsQuery,
	type CurrentCollectionProductsQueryVariables,
	CurrentCollectionProductsDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ICurrentCollectionProductsHook } from '@/shared/interfaces/hooks/api/product/product.interface'
import type { TypeProduct } from '@/shared/types/api/product/product.type'
import { useEffect, useRef, useState } from 'react'

export const useCurrentCollectionProducts = ({
	slug,
	catalog: initialCatalog,
}: ICurrentCollectionProductsHook) => {
	const [catalog, setCatalog] = useState(initialCatalog)
	const [isLoading, setIsLoading] = useState(false)

	const ref = useRef<HTMLUListElement | null>(null)

	const getMore = async () => {
		setIsLoading(true)

		const { data } = await apolloClient.query<
			CurrentCollectionProductsQuery,
			CurrentCollectionProductsQueryVariables
		>({
			query: CurrentCollectionProductsDocument,
			variables: {
				slug,
				take: 12,
				after: catalog.pageInfo.endCursor,
			},
		})

		const products = data.collection?.products.nodes || []
		const pageInfo = data.collection?.products.pageInfo

		setIsLoading(false)

		if (!products || !pageInfo) return

		setCatalog((prev) => ({
			nodes: [...prev.nodes, ...(products as TypeProduct[])],
			pageInfo: pageInfo,
		}))
	}

	useEffect(() => {
		const handleScroll = async () => {
			if (!ref.current) return

			if (isLoading || !catalog.pageInfo.hasNextPage) return

			const rect = ref.current.getBoundingClientRect()
			const bottomDistance = rect.bottom - window.innerHeight

			if (bottomDistance < window.innerHeight * 0.5) {
				await getMore()
			}
		}

		window.addEventListener('scroll', handleScroll)

		return () => window.removeEventListener('scroll', handleScroll)
	}, [isLoading, catalog.pageInfo.hasNextPage, getMore])

	return {
		ref,
		products: catalog.nodes,
	}
}
