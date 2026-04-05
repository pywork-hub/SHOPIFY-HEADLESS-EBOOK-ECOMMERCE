import type { SearchTermFragment } from '@/__generated__/shopify/shopify'

export function formatSuggestions(
	searchTerm: string,
	suggestions: SearchTermFragment[],
	max: number
) {
	const lowerSearch = searchTerm.toLowerCase()

	return suggestions
		.filter((suggestion) =>
			suggestion.name?.value?.toLowerCase().includes(lowerSearch)
		)
		.sort((a, b) => {
			const aLower = a.name?.value?.toLowerCase()
			const bLower = b.name?.value?.toLowerCase()

			const aStarts = aLower?.startsWith(lowerSearch) ? 0 : 1
			const bStarts = bLower?.startsWith(lowerSearch) ? 0 : 1

			if (aStarts !== bStarts) return aStarts - bStarts

			return (
				(a?.name?.value as string).length - (b?.name?.value as string).length
			)
		})
		.map((suggestion) => {
			const regex = new RegExp(`(${searchTerm})`, 'i')
			const parts = suggestion?.name?.value?.split(regex)

			return {
				term: suggestion?.searchTerm?.value,
				parts: parts?.map((part) => ({
					text: part,
					isMatch: regex.test(part),
				})),
			}
		})
		.slice(0, max)
}
