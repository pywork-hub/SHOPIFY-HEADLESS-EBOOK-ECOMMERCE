import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import Scrollbar from '@/components/elements/scrollbar/Scrollbar'
import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'
import type { TypeProductColor } from '@/shared/types/api/product/product.type'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './ProductColors.module.scss'

const ProductColors: FC<ICurrentProduct> = ({ product }) => {
	return (
		<Scrollbar
			className={styles.scrollbar}
			boxClassName={styles.description}
			trackClassName={styles.track}
			thumbClassName={styles.thumb}
			direction="horizontal"
		>
			<ul className={styles.items}>
				{product.colors?.references?.nodes.map((node) => {
					const variant = node as TypeProductColor

					return (
						<li key={variant.handle} className={styles.item}>
							{variant.handle === product.handle ? (
								<div
									className={formatClassName([styles.variant, styles.active])}
								>
									<div className={styles.preview}>
										<Image
											src={variant.images.nodes[0].url}
											width={270}
											height={270}
											alt={variant.images.nodes[0].altText || variant.title}
											decoding="async"
											loading="lazy"
										/>
										<span
											className={styles.border}
											style={{
												backgroundColor:
													variant.format?.reference?.color?.value,
											}}
										/>
									</div>
									{variant.format?.reference && (
										<div
											className={styles.format}
											style={
												{
													'--color': variant.format.reference.color?.value,
												} as React.CSSProperties
											}
										>
											{variant.format.reference.label?.value}
										</div>
									)}
								</div>
							) : (
								<Link
									className={styles.variant}
									href={PUBLIC_ROUTE.PRODUCT(variant.handle)}
								>
									<div className={styles.preview}>
										<Image
											src={variant.images.nodes[0].url}
											width={270}
											height={270}
											alt={variant.images.nodes[0].altText || variant.title}
											decoding="async"
											loading="lazy"
										/>
										<span
											className={styles.line}
											style={{
												backgroundColor:
													variant.format?.reference?.color?.value,
											}}
										/>
									</div>
									{variant.format?.reference && (
										<div
											className={styles.format}
											style={
												{
													'--color': variant.format.reference.color?.value,
												} as React.CSSProperties
											}
										>
											{variant.format.reference.label?.value}
										</div>
									)}
								</Link>
							)}
						</li>
					)
				})}
			</ul>
		</Scrollbar>
	)
}

export default ProductColors
