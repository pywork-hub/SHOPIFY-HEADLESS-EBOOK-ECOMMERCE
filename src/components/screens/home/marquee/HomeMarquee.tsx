import Marquee from '@/components/elements/marquee/Marquee'
import type { IHomeMarquee } from '@/shared/interfaces/components/screens/home/home.interface'
import type { FC } from 'react'
import styles from './HomeMarquee.module.scss'

const HomeMarquee: FC<IHomeMarquee> = ({ marquee }) => {
	return (
		<section className={styles.section}>
			<Marquee
				className={styles.marquee}
				listClassName={styles.items}
				itemClassName={styles.item}
				marquee={marquee}
			/>
		</section>
	)
}

export default HomeMarquee
