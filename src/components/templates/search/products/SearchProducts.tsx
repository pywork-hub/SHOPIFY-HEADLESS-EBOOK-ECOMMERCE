import Product from '@/components/parts/product/Product'
import type { ISearchProducts } from '@/shared/interfaces/components/templates/search/search.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import globalStyles from '../Search.module.scss'
import styles from './SearchProducts.module.scss'

const SearchProducts: FC<ISearchProducts> = ({ products, close }) => {
	return (
		<div className={styles.products}>
			<h2 className={formatClassName([globalStyles.heading, styles.heading])}>
				Products
			</h2>
			<ul className={styles.list}>
				{products.map((product) => (
					<Product
						key={product.handle}
						className={styles.item}
						product={product}
						close={close}
					/>
				))}
			</ul>
		</div>
	)
}

export default SearchProducts
