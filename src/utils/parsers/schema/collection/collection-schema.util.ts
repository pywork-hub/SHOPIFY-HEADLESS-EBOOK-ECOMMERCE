import { BRAND_NAME, WEBSITE_URL } from '@/base/global/global.base'
import type { ICurrentCollectionSchema } from '@/shared/interfaces/api/collection/collection.interface'

export const collectionSchema = ({
	slug,
	...collection
}: ICurrentCollectionSchema) => ({
	'@context': 'https://schema.org',
	'@type': 'ProductCollection',

	name: collection.title,
	description: collection.description,
	url: `${WEBSITE_URL}/collection/${collection.handle}`,
	image: collection.image?.url ? [collection.image.url] : undefined,

	collectionSize: collection.schemaProducts.nodes.length,

	brand: {
		'@type': 'Brand',
		name: BRAND_NAME,
		url: WEBSITE_URL,
	},

	audience: {
		'@type': 'PeopleAudience',
		suggestedGender: 'male',
	},

	includesObject: collection.schemaProducts.nodes.map((product) => ({
		'@type': 'TypeAndQuantityNode',

		typeOfGood: {
			'@type': 'Product',
			name: product.title,
			url: `${WEBSITE_URL}/product/${product.handle}`,
			image: product.images.nodes.map(({ url }) => url),
			size: product.options?.[0]?.values || [],

			audience: {
				'@type': 'PeopleAudience',
				suggestedGender: 'male',
			},

			brand: {
				'@type': 'Brand',
				name: BRAND_NAME,
				url: WEBSITE_URL,
			},

			offers: {
				'@type': 'Offer',
				url: `${WEBSITE_URL}/product/${product.handle}`,
				priceCurrency: 'USD',
				price: product.priceRange.minVariantPrice.amount,
				availability: product.availableForSale
					? 'https://schema.org/InStock'
					: 'https://schema.org/OutOfStock',
				itemCondition: 'https://schema.org/NewCondition',
				seller: {
					'@type': 'Organization',
					name: BRAND_NAME,
					url: WEBSITE_URL,
				},
			},
		},

		amountOfThisGood: product.totalInventory,
		unitCode: 'EACH',
	})),
})
