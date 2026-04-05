import type { ISearchTerm } from '@/shared/interfaces/common/param/param.interface'
import type { FC } from 'react'
import globalStyles from '../Search.module.scss'
import styles from './SearchEmpty.module.scss'

const SearchEmpty: FC<ISearchTerm> = ({ searchTerm }) => {
	return (
		<div>
			<h2 className={globalStyles.heading}>No Results Found</h2>
			<p className={styles.empty}>
				We are sorry but we can’t find any results for “{searchTerm}”
			</p>
		</div>
	)
}

export default SearchEmpty
