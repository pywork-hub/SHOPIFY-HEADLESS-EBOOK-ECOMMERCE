import type { IMarquee } from '@/shared/interfaces/components/elements/marquee/marquee.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Marquee.module.scss'

const Marquee: FC<IMarquee> = ({
	marquee,
	listClassName,
	itemClassName,
	className,
}) => {
	return (
		<div className={formatClassName([styles.marquee, className])}>
			{Array.from({ length: Number(marquee?.count?.value) || 2 }).map(
				(_, index) => (
					<ul
						key={index}
						className={formatClassName([styles.items, listClassName])}
					>
						{marquee.items?.references?.nodes.map((item, index) => (
							<li
								key={index}
								className={formatClassName([styles.item, itemClassName])}
								dangerouslySetInnerHTML={{
									__html: `${item.icon?.value ?? ''}<span>${
										item.heading?.value
									}</span>`,
								}}
							/>
						))}
					</ul>
				)
			)}
		</div>
	)
}

export default Marquee
