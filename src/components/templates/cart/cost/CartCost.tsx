import type { ICartCost } from '@/shared/interfaces/components/templates/cart/cart.interface'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import type { FC } from 'react'
import styles from './CartCost.module.scss'

const CartCost: FC<ICartCost> = ({ cost }) => {
	return (
		<div className={styles.cost}>
			<span>Total</span>
			<span>{formatPrice(cost.totalAmount.amount)}</span>
		</div>
	)
}

export default CartCost
