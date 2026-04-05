import Image from '@/components/common/image/Image'
import Scrollbar from '@/components/elements/scrollbar/Scrollbar'
import XIcon from '@/components/icons/other/XIcon'
import { useOutsideState } from '@/hooks/helpers/outside/useOutsideState.hook'
import type { ISize } from '@/shared/interfaces/components/templates/size/size.interface'
import type { FC } from 'react'
import Portal from '../portal/Portal'
import styles from './Size.module.scss'

const Size: FC<ISize> = ({ size }) => {
	const { ref, buttonRef, isShow, toggle } =
		useOutsideState<HTMLDivElement>(true)

	return (
		<>
			<button ref={buttonRef} className={styles.trigger} onClick={toggle}>
				Size Guide
			</button>
			{isShow && (
				<Portal>
					<div className={styles.overlay}>
						<div ref={ref} className={styles.size}>
							<div className={styles.head}>
								<h2 className={styles.heading}>Find your size</h2>
								<button className={styles.close} onClick={toggle}>
									<XIcon />
								</button>
							</div>
							<div className={styles.content}>
								{size.file?.reference?.image && (
									<Image
										width={720}
										height={720}
										src={size.file.reference.image.url}
										alt={size.file.reference.image.url.altText}
										decoding="async"
										loading="lazy"
									/>
								)}
								{size.chart?.value && (
									<Scrollbar
										className={styles.scrollbar}
										boxClassName={styles.box}
										trackClassName={styles.track}
										thumbClassName={styles.thumb}
										direction="horizontal"
										dangerouslySetInnerHTML={{
											__html: size.chart?.value,
										}}
									/>
								)}
								<p className={styles.note}>
									Please note that the measurements provided in the tables may
									vary slightly with a margin of 1 to 2 cm on all measurements.
								</p>
							</div>
						</div>
					</div>
				</Portal>
			)}
		</>
	)
}

export default Size
