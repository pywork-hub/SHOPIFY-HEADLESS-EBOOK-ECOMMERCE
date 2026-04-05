export type TypeFeedback = {
	rating: number
	body: string
	created_at: string
	pictures: {
		urls: {
			small: string
			compact: string
			huge: string
			original: string
		}
	}[]
}
