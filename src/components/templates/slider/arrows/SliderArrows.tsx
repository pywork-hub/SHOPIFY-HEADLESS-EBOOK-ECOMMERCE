import ChevronLeftIcon from '@/components/icons/other/ChevronLeftIcon'
import ChevronRightIcon from '@/components/icons/other/ChevronRightIcon'
import type { ISliderArrows } from '@/shared/interfaces/components/templates/slider/slider.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './SliderArrows.module.scss'

const SliderArrows: FC<ISliderArrows> = ({
	prevClassName,
	nextClassName,
	isFirst,
	isEnd,
	onPrev,
	onNext,
}) => {
	return (
		<>
			<button
				className={formatClassName([styles.arrow, prevClassName])}
				onClick={onPrev}
				disabled={isFirst}
			>
				<ChevronLeftIcon />
			</button>
			<button
				className={formatClassName([styles.arrow, nextClassName])}
				onClick={onNext}
				disabled={isEnd}
			>
				<ChevronRightIcon />
			</button>
		</>
	)
}

export default SliderArrows
