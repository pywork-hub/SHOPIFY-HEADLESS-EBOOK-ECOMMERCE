import Rating from '@/components/elements/rating/Rating'
import CheckIcon from '@/components/icons/other/CheckIcon'
import type { IProduct } from '@/shared/interfaces/components/templates/product/product.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import { getPercent } from '@/utils/helpers/math/get-percent.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './ProductInfo.module.scss'

const ProductInfo: FC<IProduct> = ({ product, isPage }) => {
	const price = product.priceRange.minVariantPrice.amount
	const salePrice = product.compareAtPriceRange.minVariantPrice.amount
	const isSale = product.compareAtPriceRange.minVariantPrice.amount > 0
	const rating = product.rating ? JSON.parse(product.rating.value) : 0

	return (
		<>
			{product.availableForSale && isSale && (
				<div className={styles.badge}>
					{getPercent(price, salePrice)}% OFF | Save{' '}
					{formatPrice(Number(salePrice - price).toFixed(2))}
				</div>
			)}
			{isPage ? (
				<h1 className={styles.name}>{product.title}</h1>
			) : (
				<h2 className={styles.name}>{product.title}</h2>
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
			{product.availableForSale && (
				<div className={styles.price}>
					<span>{formatPrice(price)}</span>
					{isSale && (
						<>
							<span>{formatPrice(salePrice)}</span>
						</>
					)}
				</div>
			)}
			{rating?.value &&
				rating.value > 0 &&
				(isPage ? (
					<Link className={styles.rating} href="#reviews">
						<Rating className={styles.stars} rating={Number(rating.value)} />
						<div className={styles.summary}>{product.rates?.value} reviews</div>
					</Link>
				) : (
					<div className={styles.rating}>
						<Rating className={styles.stars} rating={Number(rating.value)} />
						<div className={styles.summary}>{product.rates?.value} reviews</div>
					</div>
				))}
			{product.excerpt?.value && (
				<div
					className={styles.content}
					dangerouslySetInnerHTML={{ __html: product.excerpt.value }}
				/>
			)}
			{product.descriptionHtml && (
				<div
					className={styles.description}
					dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
				/>
			)}
			<ul className={styles.notes}>
				<li className={styles.note}>
					<CheckIcon />
					<span>Available on all major platforms</span>
				</li>
				<li className={styles.note}>
					<CheckIcon />
					<span>Buy once, access forever</span>
				</li>
				<li className={styles.note}>
					<CheckIcon />
					<span>No hidden fees</span>
				</li>
				<li
					className={formatClassName([
						styles.note,
						product.availableForSale ? styles.green : styles.red,
					])}
				>
					<span className={styles.indicator} />
					<span>
						{product.availableForSale
							? 'In stock — limited availability'
							: 'Sold out — no longer available'}
					</span>
				</li>
			</ul>
		</>
	)
}

export default ProductInfo
