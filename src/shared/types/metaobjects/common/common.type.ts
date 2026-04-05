import type {
	ImageFragment,
	VideoFragment,
} from '@/__generated__/shopify/shopify'

export type TypeValue = {
	value: string
}

export type TypeFile = {
	image?: ImageFragment['image']
	sources?: VideoFragment['sources']
}
