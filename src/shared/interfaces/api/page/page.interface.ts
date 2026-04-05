import type {
	BlogPageQuery,
	HomePageQuery,
	PageQuery,
	PolicyPageQuery,
} from '@/__generated__/shopify/shopify'

export interface IPage {
	page: NonNullable<PageQuery['page']>
}

export interface IPolicyPage {
	page: NonNullable<PolicyPageQuery['page']>
}

export interface IHomePage {
	page: HomePageQuery['home']
}

export interface IBlogPage {
	page: BlogPageQuery
}
