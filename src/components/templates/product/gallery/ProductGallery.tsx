'use client'

import Image from '@/components/common/image/Image'
import XIcon from '@/components/icons/other/XIcon'
import { useSlider } from '@/hooks/components/templates/slider/useSlider.hook'
import { useZoom } from '@/hooks/helpers/zoom/useZoom.hook'
import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import SliderArrows from '../../slider/arrows/SliderArrows'
import SliderProgress from '../../slider/progress/SliderProgress'
import Slider from '../../slider/Slider'
import styles from './ProductGallery.module.scss'

const ProductGallery: FC<ICurrentProduct> = ({ product }) => {
	const { ref, progress, ...slider } = useSlider({
		count: product.images.nodes.length,
		isProgress: true,
	})

	const {
		activeEl,
		scale,
		isZoom,
		position,
		toggleZoom,
		handleMouseMove,
		handleTouchStart,
		handleTouchMove,
		handleTouchEnd,
	} = useZoom({
		ref,
	})

	return (
		<div className={styles.gallery}>
			<SliderArrows
				prevClassName={styles.prev}
				nextClassName={styles.next}
				{...slider}
			/>
			<Slider ref={ref} className={styles.slider}>
				{product.images.nodes.map((image, index) => (
					<li
						key={index}
						className={formatClassName([
							styles.slide,
							isZoom &&
								activeEl === ref.current?.children[index] &&
								styles.zoom,
						])}
						onMouseMove={handleMouseMove}
						onTouchStart={handleTouchStart}
						onTouchMove={handleTouchMove}
						onTouchEnd={handleTouchEnd}
						onClick={(e) => toggleZoom(e.currentTarget)}
					>
						<Image
							src={image.url}
							width={1250}
							height={1250}
							alt={image.altText || product.title}
							decoding="sync"
							loading="eager"
							style={{
								transform: isZoom
									? `translate(${position.x}px, ${position.y}px) scale(${scale})`
									: 'none',
							}}
						/>
						{isZoom && (
							<button
								className={styles.close}
								onClick={(e) =>
									toggleZoom(e.currentTarget.closest('li') as HTMLLIElement)
								}
							>
								<XIcon />
							</button>
						)}
					</li>
				))}
			</Slider>
			{product.images.nodes.length > 1 && (
				<SliderProgress className={styles.progress} progress={progress} />
			)}
		</div>
	)
}

export default ProductGallery
