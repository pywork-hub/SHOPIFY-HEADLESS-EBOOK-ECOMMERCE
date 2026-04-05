'use client'

import Container from '@/components/common/container/Container'
import Product from '@/components/parts/product/Product'
import { useCurrentSearchProducts } from '@/hooks/api/product/useCurrentSearchProducts.hook'
import type { ICurrentSearch } from '@/shared/interfaces/api/search/search.interface'
import type { FC } from 'react'
import styles from './Search.module.scss'

const Search: FC<ICurrentSearch> = ({ catalog, query }) => {
	const { ref, products } = useCurrentSearchProducts({ catalog, query })

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				<h1 className={styles.heading}>
					<span>Results for:</span> "{query}"
				</h1>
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
					<p className={styles.empty}>No products found for "{query}".</p>
				)}
			</Container>
		</section>
	)
}

export default Search
