'use client'

import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import SearchIcon from '@/components/icons/other/SearchIcon'
import XIcon from '@/components/icons/other/XIcon'
import Portal from '@/components/templates/portal/Portal'
import { useSearch } from '@/hooks/api/search/useSearch.hook'
import { useOutsideState } from '@/hooks/helpers/outside/useOutsideState.hook'
import type { ISearch } from '@/shared/interfaces/metaobjects/search/search.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import SearchEmpty from './empty/SearchEmpty'
import SearchHistory from './history/SearchHistory'
import SearchProducts from './products/SearchProducts'
import styles from './Search.module.scss'
import SearchSuggestions from './suggestions/SearchSuggestions'
import SearchTags from './tags/SearchTags'

const Search: FC<ISearch> = ({ search }) => {
	const { isShow, toggle, ref, buttonRef } =
		useOutsideState<HTMLDivElement>(true)

	const {
		products,
		isMore,
		isLoading,
		searchTerm,
		onChange,
		onReset,
		onEnter,
	} = useSearch({ close: toggle })

	return (
		<>
			<button ref={buttonRef} className={styles.trigger} onClick={toggle}>
				<SearchIcon />
				<span>What are you looking for today?</span>
			</button>
			{isShow && (
				<Portal>
					<div className={styles.overlay}>
						<div ref={ref} className={styles.modal}>
							<Container className={styles.search}>
								<div className={styles.field}>
									<SearchIcon />
									<input
										className={formatClassName([
											styles.input,
											searchTerm && styles.active,
										])}
										placeholder="What are you looking for today?"
										value={searchTerm}
										onChange={onChange}
										onKeyUp={onEnter}
										onKeyDown={onEnter}
									/>
									{searchTerm && (
										<button className={styles.reset} onClick={onReset}>
											<XIcon />
										</button>
									)}
								</div>
								<button className={styles.close} onClick={toggle}>
									<XIcon />
								</button>
							</Container>
							{searchTerm ? (
								isLoading ? (
									<Container size="sm" className={styles.content}>
										<div className={styles.box}>
											<Loader className={styles.loader} />
										</div>
									</Container>
								) : products.length > 0 ? (
									<Container size="md" className={styles.content}>
										<div className={styles.suggested}>
											<SearchSuggestions
												suggestions={
													search?.suggestions?.references?.nodes || []
												}
												searchTerm={searchTerm}
												close={toggle}
											/>
											<SearchProducts
												products={products}
												isMore={isMore}
												close={toggle}
											/>
										</div>
										{isMore && (
											<div className={styles.all}>
												<Link
													className={styles.more}
													href={PUBLIC_ROUTE.SEARCH(searchTerm)}
													onClick={toggle}
												>
													View all "<span>{searchTerm}</span>"
												</Link>
											</div>
										)}
									</Container>
								) : (
									<Container size="sm" className={styles.content}>
										<SearchEmpty searchTerm={searchTerm} />
										<div className={styles.row}>
											<SearchTags
												tags={search?.tags?.references?.nodes || []}
												close={toggle}
											/>
											<SearchHistory close={toggle} />
										</div>
									</Container>
								)
							) : (
								<Container size="sm" className={styles.content}>
									<div className={styles.row}>
										<SearchTags
											tags={search?.tags?.references?.nodes || []}
											close={toggle}
										/>
										<SearchHistory close={toggle} />
									</div>
								</Container>
							)}
						</div>
					</div>
				</Portal>
			)}
		</>
	)
}

export default Search
