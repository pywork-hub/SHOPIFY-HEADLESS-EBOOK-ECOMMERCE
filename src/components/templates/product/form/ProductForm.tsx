'use client'

import Loader from '@/components/elements/loader/Loader'
import BasketIcon from '@/components/icons/other/BasketIcon'
import { useProductForm } from '@/hooks/components/templates/product/useProductForm.hook'
import type { IProduct } from '@/shared/interfaces/components/templates/product/product.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import { type FC } from 'react'
import styles from './ProductForm.module.scss'

const ProductForm: FC<IProduct> = ({ product, isPage }) => {
	const { formRef, sizeId, addToBag, setSize, isError, isLoading } =
		useProductForm()

	return (
		<>
			{product.variants.nodes.length > 1 && (
				<div ref={formRef} className={styles.box}>
					<ul
						className={formatClassName([
							styles.items,
							isError && styles.errored,
						])}
					>
						{product.variants.nodes.map((variant) => {
							return (
								<li key={variant.id} className={styles.item}>
									{product.availableForSale && variant.availableForSale ? (
										<button
											className={formatClassName([
												styles.size,
												styles.active,
												sizeId === variant.id && styles.picked,
											])}
											onClick={() => setSize(variant.id)}
										>
											{variant.selectedOptions[0].value}
										</button>
									) : (
										<div
											className={formatClassName([
												styles.size,
												styles.inactive,
											])}
										>
											{variant.selectedOptions[0].value}
										</div>
									)}
								</li>
							)
						})}
					</ul>
					{isError && (
						<p className={styles.error}>Oops! Please select a variant.</p>
					)}
				</div>
			)}
			{product.marketplaces?.references?.nodes.map((node, index) => (
				<Link
					key={index}
					className={formatClassName([
						styles.button,
						isPage && node.isFixed?.value === 'true' && styles.fixed,
					])}
					href={node.link?.value || ''}
					style={
						{
							'--bg': node.marketplace?.reference?.backgroundColor?.value,
							'--color': node.marketplace?.reference?.color?.value,
							'--hover-bg':
								node.marketplace?.reference?.backgroundHoverColor?.value,
							'--hover-color': node.marketplace?.reference?.hoverColor?.value,
						} as React.CSSProperties
					}
					dangerouslySetInnerHTML={{
						__html: `${node.marketplace?.reference?.icon?.value} <span>${node.marketplace?.reference?.label?.value}</span>`,
					}}
				/>
			))}
			{product.availableForSale ? (
				isLoading ? (
					<div
						className={formatClassName([
							styles.cart,
							isPage &&
								product.marketplaces?.references?.nodes.length === 0 &&
								styles.fixed,
						])}
					>
						<Loader className={styles.loader} />
					</div>
				) : (
					<button
						className={formatClassName([styles.cart])}
						onClick={() => addToBag(product)}
					>
						<BasketIcon />
						<span>Add To Cart</span>
					</button>
				)
			) : (
				<div className={styles.cart}>Sold Out</div>
			)}
		</>
	)
}

export default ProductForm
