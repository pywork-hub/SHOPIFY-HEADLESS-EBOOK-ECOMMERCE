import { useScrollbar } from '@/hooks/components/elements/scrollbar/useScrollbar.hook'
import type { IScrollbar } from '@/shared/interfaces/components/elements/scrollbar/scrollbar.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Scrollbar.module.scss'

const Scrollbar: FC<IScrollbar> = ({
	className,
	boxClassName,
	trackClassName,
	thumbClassName,
	children,
	direction,
	...rest
}) => {
	const { containerRef, thumbRef, handleDrag, thumbSize, thumbOffset } =
		useScrollbar({ direction })

	return (
		<div className={formatClassName([styles.container, className])}>
			<div
				ref={containerRef}
				className={formatClassName([
					styles.box,
					styles[direction],
					boxClassName,
				])}
				{...rest}
			>
				{children}
			</div>
			{containerRef.current?.clientWidth !== thumbSize && (
				<div
					className={formatClassName([
						styles.track,
						styles[direction],
						trackClassName,
					])}
				>
					<div
						ref={thumbRef}
						onPointerDown={handleDrag}
						className={formatClassName([styles.thumb, thumbClassName])}
						style={
							direction === 'vertical'
								? { height: `${thumbSize}px`, top: thumbOffset }
								: { width: `${thumbSize}px`, left: thumbOffset }
						}
					/>
				</div>
			)}
		</div>
	)
}

export default Scrollbar
