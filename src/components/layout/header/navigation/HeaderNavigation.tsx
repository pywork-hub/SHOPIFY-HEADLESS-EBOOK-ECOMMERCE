import type { IHeaderNavigation } from '@/shared/interfaces/components/layout/header/header.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './HeaderNavigation.module.scss'

const HeaderNavigation: FC<IHeaderNavigation> = ({
	menu,
	initialIndex,
	onClick,
	onSelect,
}) => {
	const renderItems = (items: (typeof menu)['items'], level = 0) =>
		items.map((item, index) => {
			const isMultiple = item.items && item.items.length > 0

			return (
				<li
					key={index}
					className={formatClassName([
						styles.item,
						initialIndex === index && styles.active,
					])}
					onClick={isMultiple && onSelect ? () => onSelect(index) : undefined}
				>
					{item.url.includes('/empty') ? (
						<div className={styles.heading}>{item.title}</div>
					) : (
						<Link className={styles.link} href={item.url} onClick={onClick}>
							<span>{item.title}</span>
						</Link>
					)}
					{isMultiple && (
						<ul
							className={formatClassName([
								styles.dropdown,
								level > 0 ? styles.child : styles.parent,
							])}
						>
							{renderItems(item.items as any, level + 1)}
						</ul>
					)}
				</li>
			)
		})

	return (
		<nav className={styles.navigation}>
			<ul className={styles.list}>{menu?.items && renderItems(menu.items)}</ul>
		</nav>
	)
}

export default HeaderNavigation
