import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Scrollbar from '@/components/elements/scrollbar/Scrollbar'
import TrendingUpIcon from '@/components/icons/other/TrendingUpIcon'
import type { ISearchTags } from '@/shared/interfaces/components/templates/search/search.interface'
import Link from 'next/link'
import type { FC } from 'react'
import globalStyles from '../Search.module.scss'
import styles from './SearchTags.module.scss'

const SearchTags: FC<ISearchTags> = ({ tags, close }) => {
	return (
		<div className={styles.column}>
			<h2 className={globalStyles.heading}>Trending Searches</h2>
			<div className={styles.box}>
				<TrendingUpIcon />
				<Scrollbar
					boxClassName={styles.description}
					trackClassName={styles.track}
					thumbClassName={styles.thumb}
					direction="horizontal"
				>
					<ul className={styles.list}>
						{tags.map((tag, index) => (
							<li key={index} className={styles.item}>
								<Link
									className={styles.link}
									href={PUBLIC_ROUTE.SEARCH(tag.searchTerm?.value)}
									onClick={close}
								>
									{tag.name?.value}
								</Link>
							</li>
						))}
					</ul>
				</Scrollbar>
			</div>
		</div>
	)
}

export default SearchTags
