'use client'

import type {
	ArticleFragment,
	NetworkFragment,
	ReviewFragment,
} from '@/__generated__/shopify/shopify'
import Container from '@/components/common/container/Container'
import Button from '@/components/elements/button/Button'
import Article from '@/components/parts/article/Article'
import CollectionCard from '@/components/parts/collection/Collection'
import Network from '@/components/parts/network/Network'
import Product from '@/components/parts/product/Product'
import Review from '@/components/parts/review/Review'
import { useBlog } from '@/hooks/components/templates/blog/useBlog.hook'
import { useSlider } from '@/hooks/components/templates/slider/useSlider.hook'
import type { ICollection } from '@/shared/interfaces/components/templates/collection/collection.interface'
import type { TypeCollection } from '@/shared/types/api/collection/collection.type'
import type { TypeProduct } from '@/shared/types/api/product/product.type'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC, ReactNode } from 'react'
import SliderArrows from '../slider/arrows/SliderArrows'
import Slider from '../slider/Slider'
import styles from './Collection.module.scss'

const Collection: FC<ICollection> = ({ className, collection }) => {
	const isProducts = !!collection.products?.references?.nodes
	const isCollection = !!collection.collections?.references?.nodes
	const isArticles = !!collection.articles?.references?.nodes
	const isReviews = !!collection.reviews?.references?.nodes
	const isBlogCollections = !!collection.blog?.references?.nodes

	const items =
		collection.products?.references?.nodes ||
		collection.networks?.references?.nodes ||
		collection.collections?.references?.nodes ||
		collection.articles?.references?.nodes ||
		collection.reviews?.references?.nodes ||
		[]

	const classNames: Record<number, string> = {
		1: styles.single,
		2: styles.double,
		3: styles.triple,
		4: styles.quad,
	}

	const { ref, ...slider } = useSlider({
		count: items.length,
		isMultiple: true,
	})

	const renderTopBox = () =>
		(collection.heading?.value ||
			collection.description?.value ||
			collection.button?.reference) && (
			<div className={styles.box}>
				<div className={styles.head}>
					{collection.heading?.value && (
						<h4 className={styles.heading}>{collection.heading.value}</h4>
					)}
					{collection.button?.reference && (
						<Button
							className={formatClassName([
								styles.button,
								styles[collection.button.reference.theme?.value as string],
							])}
							button={collection.button.reference}
							isManually
						/>
					)}
				</div>
				{collection.description?.value && (
					<p className={styles.description}>{collection.description.value}</p>
				)}
			</div>
		)

	const renderArrows = () => (
		<div className={styles.arrows}>
			<SliderArrows
				prevClassName={styles.prev}
				nextClassName={styles.next}
				{...slider}
			/>
		</div>
	)

	const renderSlider = (children: ReactNode, length: number) => (
		<Slider
			className={formatClassName([
				styles.items,
				length > 4 ? styles.multiple : classNames[length],
			])}
			ref={ref}
		>
			{children}
		</Slider>
	)

	if (isBlogCollections) {
		const { articles, slug, setSlug } = useBlog({
			collections: collection.blog?.references?.nodes || [],
		})

		return (
			<section className={className}>
				<Container className={styles.top}>
					<div className={styles.wrapper}>
						{renderTopBox()}
						<ul className={styles.tabs}>
							{collection.blog?.references?.nodes.map((collection, index) => {
								const isPicked = collection.handle === slug

								return (
									<li key={index}>
										{isPicked ? (
											<div
												className={formatClassName([styles.tab, styles.picked])}
											>
												{collection.name?.value}
											</div>
										) : (
											<button
												className={styles.tab}
												onClick={() => setSlug(collection.handle)}
											>
												{collection.name?.value}
											</button>
										)}
									</li>
								)
							})}
						</ul>
					</div>
					{articles.length > 4 && renderArrows()}
				</Container>
				{renderSlider(
					articles.map((item, index) => (
						<Article
							key={index}
							className={styles.item}
							article={item as ArticleFragment}
						/>
					)),
					articles.length
				)}
			</section>
		)
	}

	return (
		<section className={className}>
			<Container className={styles.top}>
				{renderTopBox()}
				{items.length > 4 && renderArrows()}
			</Container>
			{renderSlider(
				items.map((item, index) =>
					isProducts ? (
						<Product
							key={index}
							className={styles.item}
							product={item as TypeProduct}
						/>
					) : isCollection ? (
						<CollectionCard
							key={index}
							className={styles.item}
							collection={item as TypeCollection}
						/>
					) : isArticles ? (
						<Article
							key={index}
							className={styles.item}
							article={item as ArticleFragment}
						/>
					) : isReviews ? (
						<Review
							key={index}
							className={styles.item}
							review={item as ReviewFragment}
						/>
					) : (
						<Network
							key={index}
							className={styles.item}
							network={item as NetworkFragment}
						/>
					)
				),
				items.length
			)}
		</section>
	)
}

export default Collection
