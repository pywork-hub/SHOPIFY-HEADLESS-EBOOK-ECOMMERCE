import type { ICartBar } from '@/shared/interfaces/components/templates/cart/cart.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import type { FC } from 'react'
import styles from './CartBar.module.scss'

const CartBar: FC<ICartBar> = ({ cart, threshold }) => {
	const total = cart.cost.totalAmount.amount

	const remaining = threshold - total
	const isRemaining = remaining > 0

	const percentage = Math.min(100, Math.max(0, (total / threshold) * 100))

	return (
		<div className={styles.bar}>
			<div className={styles.note}>
				<p>
					{isRemaining
						? `You’re just ${formatPrice(remaining)} away from a mystery gift!`
						: 'Awesome! Your mystery gift is ready!'}
				</p>
			</div>
			<div className={formatClassName([styles.progress])}>
				<span style={{ width: `${percentage}%` }} />
			</div>
			<ul className={styles.labels}>
				<li className={styles.label}>$0</li>
				<li className={styles.label}>${threshold}</li>
			</ul>
		</div>
	)
}

export default CartBar
