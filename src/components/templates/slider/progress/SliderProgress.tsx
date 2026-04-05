import type { ISliderProgress } from '@/shared/interfaces/components/templates/slider/slider.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './SliderProgress.module.scss'

const SliderProgress: FC<ISliderProgress> = ({ progress, className }) => {
	const left = (92 * progress) / 100

	return (
		<div className={formatClassName([styles.progress, className])}>
			<div className={styles.slider}>
				<span className={styles.pill} style={{ left: `${left}px` }} />
			</div>
		</div>
	)
}

export default SliderProgress
