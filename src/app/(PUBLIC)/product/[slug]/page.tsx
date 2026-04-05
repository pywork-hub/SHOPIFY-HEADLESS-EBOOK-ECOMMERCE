import NotFoundPage from '@/app/not-found'
import {
	BRAND_NAME,
	getAlternates,
	INDEX_PAGE,
	WEBSITE_URL,
} from '@/base/global/global.base'
import Product from '@/components/screens/product/Product'
import { useFeedbacks } from '@/hooks/api/feedback/useFeedbacks.hook'
import { useCurrentProduct } from '@/hooks/api/product/useCurrentProduct.hook'
import { useCurrentProductSeo } from '@/hooks/api/seo/useCurrentProductSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'
import { productSchema } from '@/utils/parsers/schema/product/product-schema.util'
import { Metadata } from 'next'

export async function generateMetadata({
	params,
}: ISlugParams): Promise<Metadata> {
	const { slug } = await params

	if (!slug) return {}

	const { seo, images } = await useCurrentProductSeo({ slug })

	return {
		...INDEX_PAGE,
		...seo,
		...getAlternates(`product/${slug}`),
		openGraph: {
			title: seo?.title,
			description: seo?.description,
			url: `${WEBSITE_URL}/product/${slug}`,
			siteName: BRAND_NAME,
			locale: 'en_US',
			...(images.length > 0 && {
				images: images.map((image) => ({
					url: image.url,
					width: image.width,
					height: image.height,
					alt: image.altText,
				})),
			}),
		},
	}
}

export default async function ProductPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { product, body } = await useCurrentProduct({
		slug,
	})

	if (!product) return <NotFoundPage />

	const { judgemeId, feedbacks, feedbacksCount } = await useFeedbacks({
		product,
	})

	return (
		<>
			<Product
				product={product}
				body={body}
				judgemeId={judgemeId}
				initialFeedbacks={feedbacks}
				feedbacksCount={feedbacksCount}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(productSchema(product)).replace(
						/</g,
						'\\u003c'
					),
				}}
			/>
		</>
	)
}
