import { PUBLIC_ROUTE } from '@/base/route/route.base'
import type { ISearchSuggestions } from '@/shared/interfaces/components/templates/search/search.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatSuggestions } from '@/utils/formats/suggestions/format-suggestions.util'
import Link from 'next/link'
import type { FC } from 'react'
import globalStyles from '../Search.module.scss'
import styles from './SearchSuggestions.module.scss'

const SearchSuggestions: FC<ISearchSuggestions> = ({
	suggestions,
	searchTerm,
	close,
}) => {
	const suggestionsParts = formatSuggestions(searchTerm, suggestions, 6)

	return (
		<div className={styles.column}>
			<h2 className={formatClassName([globalStyles.heading, styles.heading])}>
				Suggestions
			</h2>
			<ul className={styles.list}>
				{suggestionsParts.length > 0 ? (
					suggestionsParts.map((suggestion, index) => (
						<li key={index} className={styles.item}>
							<Link
								className={styles.link}
								href={PUBLIC_ROUTE.SEARCH(suggestion.term)}
								onClick={close}
							>
								{suggestion.parts?.map((part, i) =>
									part.isMatch ? (
										<span key={i} className={styles.highlight}>
											{part.text}
										</span>
									) : (
										part.text
									)
								)}
							</Link>
						</li>
					))
				) : (
					<li className={styles.item}>
						<Link
							className={styles.link}
							href={PUBLIC_ROUTE.SEARCH(searchTerm)}
							onClick={close}
						>
							{searchTerm}
						</Link>
					</li>
				)}
			</ul>
		</div>
	)
}

export default SearchSuggestions
