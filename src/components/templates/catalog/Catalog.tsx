import Container from '@/components/common/container/Container'
import type { FC } from 'react'
import styles from './Catalog.module.scss'

const Catalog: FC = () => {
	return (
		<section>
			<Container className={styles.wrapper}>
				<div className={styles.sidebar}></div>
				<div className={styles.catalog}>
					{/* {products.length > 0 ? (
							<>
								<ul className={styles.products}>
									{products.map((product) => (
										<Product
											key={product.handle}
											className={styles.product}
											product={product}
										/>
									))}
								</ul>
								{pagination.hasNextPage &&
									(isLoading ? (
										<div className={styles.more}>
											<Loader className={styles.loader} />
										</div>
									) : (
										<button
											className={styles.more}
											onClick={async () => await getMore()}
										>
											Load More
										</button>
									))}
							</>
						) : (
							<div className={styles.empty}>
								Looks like there’s nothing here yet.
							</div>
						)} */}
				</div>
			</Container>
		</section>
	)
}

export default Catalog
