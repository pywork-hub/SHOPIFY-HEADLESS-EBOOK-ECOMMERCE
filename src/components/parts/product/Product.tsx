import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import Rating from '@/components/elements/rating/Rating'
import type { IProduct } from '@/shared/interfaces/api/product/product.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Product.module.scss'

const Product: FC<IProduct> = ({ product, close, className }) => {
	const firstImage = product.images.nodes[0]
	const rating = product.rating ? JSON.parse(product.rating.value) : 0

	return (
		<li className={formatClassName([styles.product, className])}>
			<div className={styles.card}>
				<Link
					className={styles.link}
					href={PUBLIC_ROUTE.PRODUCT(product.handle)}
					onClick={close}
				>
					<div className={styles.media}>
						{product.badges?.references?.nodes.map((badge, index) => (
							<div
								key={index}
								className={formatClassName([
									styles.badge,
									badge.side?.value && styles[badge.side.value],
								])}
								style={{
									backgroundColor: badge.background?.value,
									color: badge.color?.value,
									fill: badge.color?.value,
								}}
								dangerouslySetInnerHTML={{
									__html: `${badge?.icon?.value ? badge.icon.value : ''}<span>${
										badge.label?.value
									}</span>`,
								}}
							/>
						))}
						<Image
							width={700}
							height={700}
							src={firstImage.url}
							alt={firstImage.altText || product.title}
							decoding="async"
							loading="lazy"
						/>
					</div>
				</Link>
			</div>
			<div className={styles.details}>
				<Link
					className={styles.link}
					href={PUBLIC_ROUTE.PRODUCT(product.handle)}
					onClick={close}
				>
					<p className={styles.name}>{product.title}</p>
					{rating?.value && rating.value > 0 && (
						<div className={styles.rating}>
							<Rating className={styles.stars} rating={Number(rating.value)} />
							<div className={styles.summary}>
								{product.rates?.value} reviews
							</div>
						</div>
					)}
					{product.format?.reference && (
						<div
							className={styles.format}
							dangerouslySetInnerHTML={{
								__html: `${product.format.reference.icon?.value}<span>${product.format.reference.label?.value}</span>`,
							}}
							style={
								{
									'--color': product.format.reference.color?.value,
								} as React.CSSProperties
							}
						/>
					)}
					<div className={styles.price}>
						<span>
							{formatPrice(product.priceRange.minVariantPrice.amount)}
						</span>
						{product.compareAtPriceRange.minVariantPrice.amount > 0 && (
							<span>
								{formatPrice(
									product.compareAtPriceRange.minVariantPrice.amount
								)}
							</span>
						)}
					</div>
				</Link>
			</div>
		</li>
	)
}

export default Product
