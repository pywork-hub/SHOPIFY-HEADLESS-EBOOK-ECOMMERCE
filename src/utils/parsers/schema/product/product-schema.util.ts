import { BRAND_NAME, WEBSITE_URL } from '@/base/global/global.base'
import type { ICurrentProductSchema } from '@/shared/interfaces/api/product/product.interface'

export const productSchema = ({ ...product }: ICurrentProductSchema) => ({
	'@context': 'https://schema.org',
	'@type': 'Product',

	name: product.title,
	description: product.description,
	url: `${WEBSITE_URL}/product/${product.handle}`,

	category: product.collections?.nodes.map(({ title }) => title).join(', '),
	image: product.images?.nodes.map(({ url }) => url),

	brand: {
		'@type': 'Brand',
		name: BRAND_NAME,
		url: WEBSITE_URL,
	},

	audience: {
		'@type': 'PeopleAudience',
		suggestedGender: 'male',
	},

	additionalProperty: product.collections?.nodes.map(({ title, handle }) => ({
		'@type': 'PropertyValue',
		name: 'Collection',
		value: title,
		url: `${WEBSITE_URL}/collection/${handle}`,
	})),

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

	aggregateRating:
		product.rates?.value && Number(product.rates.value) > 0
			? {
					'@type': 'AggregateRating',
					ratingValue:
						product.rating?.value && JSON.parse(product.rating.value).value,
					reviewCount: Number(product.rates.value),
			  }
			: undefined,
})
