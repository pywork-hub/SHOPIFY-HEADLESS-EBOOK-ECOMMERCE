import {
	ProductSortKeys,
	useProductsQuery,
} from '@/__generated__/shopify/shopify'
import { PUBLIC_ROUTE } from '@/base/route/route.base'
import { useDebounce } from '@/hooks/helpers/debounce/useDebounce.hook'
import type { IClose } from '@/shared/interfaces/common/global/global.interface'
import { useRouter } from 'next/navigation'
import { type ChangeEvent, type KeyboardEvent, useState } from 'react'

export const useSearch = ({ close }: IClose) => {
	const [searchTerm, setSearchTerm] = useState('')
	const [isLoading, setIsLoading] = useState(false)

	const { replace } = useRouter()

	const debouncedValue = useDebounce(searchTerm, 200)

	const onChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
		setIsLoading(true)
		setSearchTerm(target.value)
	}

	const onReset = () => {
		setIsLoading(false)
		setSearchTerm('')
	}

	const onEnter = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key !== 'Enter') return

		close()
		replace(PUBLIC_ROUTE.SEARCH(searchTerm))
	}

	const { data, loading } = useProductsQuery({
		fetchPolicy: 'no-cache',
		skip: !debouncedValue,
		variables: {
			take: 4,
			searchTerm: debouncedValue,
			sort: ProductSortKeys.CreatedAt,
			reverse: true,
		},
		onCompleted: () => setIsLoading(false),
	})

	return {
		products: data?.products.nodes || [],
		isMore: data?.products.pageInfo.hasNextPage || false,
		isLoading: isLoading || loading,
		searchTerm,
		onChange,
		onReset,
		onEnter,
	}
}
