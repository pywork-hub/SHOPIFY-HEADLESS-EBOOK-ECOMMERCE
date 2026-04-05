import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import ChevronDownIcon from '@/components/icons/other/ChevronDownIcon'
import TrashIcon from '@/components/icons/other/TrashIcon'
import type { ICartItems } from '@/shared/interfaces/components/templates/cart/cart.interface'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './CartItems.module.scss'

const CartItems: FC<ICartItems> = ({ items, update, remove }) => {
	return (
		<ul className={styles.items}>
			{items.map((item) => {
				const product = item.merchandise.product
				const image = product.images.nodes[0]

				return (
					<li key={item.id} className={styles.item}>
						<div className={styles.preview}>
							<Link
								className={styles.link}
								href={PUBLIC_ROUTE.PRODUCT(product.handle)}
							>
								<Image
									src={image.url}
									width={160}
									height={160}
									alt={image.altText || product.title}
									decoding="async"
									loading="lazy"
								/>
							</Link>
						</div>
						<div className={styles.details}>
							<div className={styles.box}>
								<h2 className={styles.name}>{product.title}</h2>
								<div className={styles.variant}>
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
									{item.merchandise.selectedOptions[0].value !==
										'Default Title' &&
										` | ${item.merchandise.selectedOptions[0].value}`}
								</div>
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
							</div>
							<div className={styles.actions}>
								<button
									className={styles.remove}
									onClick={() => remove(item.id)}
								>
									<TrashIcon />
								</button>
								<div className={styles.quantity}>
									<span>Qty: {item.quantity}</span>
									<ChevronDownIcon />
									<select
										className={styles.select}
										onChange={({ target }) =>
											update(item.id, Number(target.value))
										}
										value={item.quantity}
									>
										{Array.from({
											length: item.merchandise.quantityAvailable
												? item.merchandise.quantityAvailable > 10
													? 10
													: item.merchandise.quantityAvailable
												: 10,
										}).map((_, index) => {
											const quantity = index + 1

											return (
												<option key={index} value={quantity}>
													{quantity}
												</option>
											)
										})}
									</select>
								</div>
							</div>
						</div>
					</li>
				)
			})}
		</ul>
	)
}

export default CartItems
