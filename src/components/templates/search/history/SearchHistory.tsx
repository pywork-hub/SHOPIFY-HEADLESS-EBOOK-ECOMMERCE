import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import Scrollbar from '@/components/elements/scrollbar/Scrollbar'
import type { IClose } from '@/shared/interfaces/common/global/global.interface'
import { useHistoryStore } from '@/store/history/history.store'
import Link from 'next/link'
import type { FC } from 'react'
import globalStyles from '../Search.module.scss'
import styles from './SearchHistory.module.scss'

const SearchHistory: FC<IClose> = ({ close }) => {
	const { products, clear } = useHistoryStore()

	return (
		<div className={styles.column}>
			<h2 className={globalStyles.heading}>Recently Viewed</h2>
			<div className={styles.box}>
				{products.length > 0 ? (
					<>
						<Scrollbar
							className={styles.scrollbar}
							boxClassName={styles.description}
							trackClassName={styles.track}
							thumbClassName={styles.thumb}
							direction="horizontal"
						>
							<ul className={styles.list}>
								{products.map((product) => (
									<li key={product.slug} className={styles.item}>
										<Link
											className={styles.product}
											href={PUBLIC_ROUTE.PRODUCT(product.slug)}
											onClick={close}
										>
											<Image
												src={product.imagePath}
												width={100}
												height={100}
												alt={product.name}
												decoding="async"
												loading="lazy"
											/>
										</Link>
									</li>
								))}
							</ul>
						</Scrollbar>
						<button className={styles.clear} onClick={clear}>
							Clear
						</button>
					</>
				) : (
					<p className={styles.empty}>You haven't viewed any products yet.</p>
				)}
			</div>
		</div>
	)
}

export default SearchHistory
