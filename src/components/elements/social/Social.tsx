import type { ISocial } from '@/shared/interfaces/components/elements/social/social.interface'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Social.module.scss'

const Social: FC<ISocial> = ({ items, className }) => {
	return (
		<ul className={className}>
			{items.map((item, index) => (
				<li key={index} className={styles.item}>
					<Link
						className={styles.link}
						href={item.link?.value as string}
						dangerouslySetInnerHTML={{ __html: item.icon?.value as string }}
						{...(item.target?.value && {
							target: item.target.value,
						})}
						{...(item.rel?.value && {
							rel: item.rel.value,
						})}
					/>
				</li>
			))}
		</ul>
	)
}

export default Social
