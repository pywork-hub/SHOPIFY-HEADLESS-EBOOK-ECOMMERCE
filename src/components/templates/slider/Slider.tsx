import type { ISlider } from '@/shared/interfaces/components/templates/slider/slider.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Slider.module.scss'

const Slider: FC<ISlider> = ({ ref, children, className }) => {
	return (
		<ul ref={ref} className={formatClassName([styles.slider, className])}>
			{children}
		</ul>
	)
}

export default Slider
