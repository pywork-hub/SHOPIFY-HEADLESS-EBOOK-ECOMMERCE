'use client'

import { AccordionFragment, BannerFragment, ContentFragment, MarqueeFragment, SliderFragment } from '@/__generated__/shopify/shopify'
import { IS_SERVER } from '@/base/global/global.base'
import Marquee from '@/components/elements/marquee/Marquee'
import Accordion from '@/components/templates/accordion/Accordion'
import Banner from '@/components/templates/banner/Banner'
import Collection from '@/components/templates/collection/Collection'
import Content from '@/components/templates/content/Content'
import ProductCard from '@/components/templates/product/Product'
import { useGoogleTagViewedProductEvent } from '@/hooks/events/google/tag/product/useGoogleTagViewedProductEvent.hook'
import { useStoreViewedProductEvent } from '@/hooks/events/store/product/useStoreViewedProductEvent.hook'
import type { IProduct } from '@/shared/interfaces/components/screens/product/product.interface'
import type { FC } from 'react'
import styles from './Product.module.scss'
import ProductFeedbacks from './feedbacks/ProductFeedbacks'

const Product: FC<IProduct> = ({ product, body, judgemeId, initialFeedbacks, feedbacksCount }) => {
	if (!IS_SERVER) {
		useStoreViewedProductEvent({ product })
		useGoogleTagViewedProductEvent({ product })
		// usePinterestViewedProductEvent({ product })
		// useKlaviyoViewedProductEvent({ product })
	}

	return (
		<>
			<ProductCard className={styles.product} product={product} isPage />
			{feedbacksCount > 0 && (
				<ProductFeedbacks
					judgemeId={judgemeId}
					initialFeedbacks={initialFeedbacks}
					feedbacksCount={feedbacksCount}
				/>
			)}
			{body?.references?.nodes.map(({ type, ...item }, index) =>
				type === 'banner' ? (
					<Banner
						key={index}
						className={styles.banner}
						banner={item as BannerFragment}
					/>
				) : type === 'collection' ? (
					<Collection
						key={index}
						className={styles.collection}
						collection={item as SliderFragment}
					/>
				) : type === 'marquee' ? (
					<Marquee key={index} marquee={item as MarqueeFragment} />
				) : type === 'accordion' ? (
					<Accordion
						key={index}
						className={styles.accordion}
						accordion={item as AccordionFragment}
						size="full"
					/>
				) : (
					<Content
						key={index}
						className={styles.content}
						content={item as ContentFragment}
					/>
				)
			)}
		</>
	)
}

export default Product
