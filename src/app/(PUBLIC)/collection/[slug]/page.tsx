import NotFoundPage from '@/app/not-found'
import {
	BRAND_NAME,
	getAlternates,
	INDEX_PAGE,
	WEBSITE_URL,
} from '@/base/global/global.base'
import Collection from '@/components/screens/collection/Collection'
import { useCurrentCollection } from '@/hooks/api/collection/useCurrentCollection.hook'
import { useCurrentCollectionSeo } from '@/hooks/api/seo/useCurrentCollectionSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'
import { collectionSchema } from '@/utils/parsers/schema/collection/collection-schema.util'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo, image } = await useCurrentCollectionSeo({ slug })

	return {
		...INDEX_PAGE,
		...seo,
		...getAlternates(`collection/${slug}`),
		openGraph: {
			title: seo?.title,
			description: seo?.description,
			url: `${WEBSITE_URL}/collection/${slug}`,
			siteName: BRAND_NAME,
			locale: 'en_US',
			...(image && {
				images: [
					{
						url: image.url,
						width: image.width,
						height: image.height,
						alt: image.altText,
					},
				],
			}),
		},
	}
}

export default async function CollectionPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { collection, content } = await useCurrentCollection({ slug })

	if (!collection) return <NotFoundPage />

	return (
		<>
			<Collection slug={slug} collection={collection} content={content} />
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(
						collectionSchema({ slug, ...collection })
					).replace(/</g, '\\u003c'),
				}}
			/>
		</>
	)
}
