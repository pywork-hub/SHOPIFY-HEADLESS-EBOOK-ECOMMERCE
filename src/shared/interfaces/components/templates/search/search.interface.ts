import type { SearchTermFragment } from '@/__generated__/shopify/shopify'
import type { IProducts } from '@/shared/interfaces/api/product/product.interface'
import type { IClose } from '@/shared/interfaces/common/global/global.interface'
import type { ISearchTerm } from '@/shared/interfaces/common/param/param.interface'

export interface ISearch extends ISearchTerm, IClose {}

export interface ISearchProducts extends IProducts, IClose {}

export interface ISearchSuggestions extends ISearchTerm, IClose {
	suggestions: SearchTermFragment[]
}

export interface ISearchTags extends IClose {
	tags: SearchTermFragment[]
}
