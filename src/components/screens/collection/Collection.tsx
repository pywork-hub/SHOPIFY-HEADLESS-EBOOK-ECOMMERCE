'use client'

import type { ImageFragment } from '@/__generated__/shopify/shopify'
import { BRAND_NAME } from '@/base/global/global.base'
import Container from '@/components/common/container/Container'
import File from '@/components/common/file/File'
import Product from '@/components/parts/product/Product'
import Content from '@/components/templates/content/Content'
import { useCurrentCollectionProducts } from '@/hooks/api/product/useCurrentCollectionProducts.hook'
import type { ICurrentCollection } from '@/shared/interfaces/api/collection/collection.interface'
import type { FC } from 'react'
import styles from './Collection.module.scss'

const Collection: FC<ICurrentCollection> = ({ slug, collection, content }) => {
	const { ref, products } = useCurrentCollectionProducts({
		slug,
		catalog: collection.products,
	})

	return (
		<>
			{collection.banner?.reference && (
				<section>
					<Container className={styles.banner}>
						{collection.title && (
							<h1 className={styles.heading}>{collection.title}</h1>
						)}
						{collection.opacity?.value && (
							<div
								className={styles.overlay}
								style={{
									backgroundColor: `rgba(0, 0, 0, ${collection.opacity.value})`,
								}}
							/>
						)}
						<File
							file={collection.banner.reference}
							attributes={
								(collection.banner.reference as ImageFragment).image
									? {
											width: 1920,
											height: 300,
											alt:
												(collection.banner.reference as ImageFragment).image
													?.altText || `${collection.title} | ${BRAND_NAME}`,
											decoding: 'async',
											loading: 'eager',
									  }
									: {
											muted: true,
											autoPlay: true,
											loop: true,
											playsInline: true,
											preload: 'auto',
									  }
							}
						/>
					</Container>
				</section>
			)}
			<section className={styles.collection}>
				<Container>
					<div className={styles.catalog}>
						{products.length > 0 ? (
							<ul ref={ref} className={styles.products}>
								{products.map((product, index) => (
									<Product
										key={index}
										className={styles.product}
										product={product}
									/>
								))}
							</ul>
						) : (
							<div className={styles.empty}>
								Looks like there’s nothing here yet.
							</div>
						)}
					</div>
				</Container>
			</section>
			{content && <Content className={styles.content} content={content} />}
		</>
	)
}

export default Collection
