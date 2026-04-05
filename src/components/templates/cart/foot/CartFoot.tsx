import Loader from '@/components/elements/loader/Loader'
import PaymentMethods from '@/components/elements/payment-methods/PaymentMethods'
import ShieldIcon from '@/components/icons/other/ShieldIcon'
import { useCartCheckout } from '@/hooks/components/templates/cart/useCartCheckout.hook'
import type { ICart } from '@/shared/interfaces/store/cart/cart-store.interface'
import type { FC } from 'react'
import styles from './CartFoot.module.scss'

const CartFoot: FC<ICart> = ({ cart }) => {
	const { isLoading, onCheckout } = useCartCheckout({ cart })

	return (
		<div className={styles.foot}>
			<div className={styles.checkout}>
				{isLoading ? (
					<div className={styles.button}>
						<Loader className={styles.loader} />
					</div>
				) : (
					<button id="checkout" className={styles.button} onClick={onCheckout}>
						<ShieldIcon />
						<span>Checkout Securely</span>
					</button>
				)}
				<PaymentMethods className={styles.methods} />
			</div>
		</div>
	)
}

export default CartFoot
