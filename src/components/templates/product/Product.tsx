import type { AccordionItemFragment } from '@/__generated__/shopify/shopify'
import Container from '@/components/common/container/Container'
import Accordion from '@/components/elements/accordion/Accordion'
import PaymentMethods from '@/components/elements/payment-methods/PaymentMethods'
import type { IProduct } from '@/shared/interfaces/components/templates/product/product.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Product.module.scss'
import ProductColors from './colors/ProductColors'
import ProductForm from './form/ProductForm'
import ProductGallery from './gallery/ProductGallery'
import ProductInfo from './info/ProductInfo'

const Product: FC<IProduct> = ({ className, product, isPage }) => {
	return (
		<section className={formatClassName([styles.section, className])}>
			<Container className={styles.wrapper}>
				<ProductGallery product={product} />
				<div className={styles.info}>
					<ProductInfo product={product} isPage={isPage} />
					{(product.colors?.references?.nodes.length ?? 0) > 0 && (
						<ProductColors product={product} />
					)}
					<ProductForm product={product} isPage={isPage} />
					<PaymentMethods className={styles.methods} />
					{product.accordions?.references?.nodes && (
						<ul className={styles.accordions}>
							{product.accordions.references.nodes.map((accordion, index) => (
								<Accordion
									key={index}
									className={styles.accordion}
									accordion={accordion as AccordionItemFragment}
								/>
							))}
						</ul>
					)}
				</div>
			</Container>
		</section>
	)
}

export default Product
