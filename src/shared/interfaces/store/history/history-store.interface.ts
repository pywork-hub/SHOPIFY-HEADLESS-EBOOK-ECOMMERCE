interface IHistoryProduct {
	name: string
	slug: string
	imagePath: string
}

export interface IHistoryStore {
	products: IHistoryProduct[]
	add: (product: IHistoryProduct) => void
	clear: () => void
}
