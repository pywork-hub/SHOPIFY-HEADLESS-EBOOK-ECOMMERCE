export interface ISlugParam {
	slug?: string
}

export interface ISlug {
	slug: string
}

export interface IQueryParam {
	query?: string
}

export interface IQuery {
	query: string
}

export interface ISearchTerm {
	searchTerm: string
}

export interface ISearchParams {
	searchParams: Promise<IQueryParam>
}

export interface ISlugParams {
	params: Promise<ISlugParam>
}
