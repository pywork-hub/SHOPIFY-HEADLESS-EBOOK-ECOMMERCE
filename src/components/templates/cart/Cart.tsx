'use client'

import Loader from '@/components/elements/loader/Loader'
import BagIcon from '@/components/icons/other/BagIcon'
import XIcon from '@/components/icons/other/XIcon'
import Portal from '@/components/templates/portal/Portal'
import { useCart } from '@/hooks/api/cart/useCart.hook'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { ICart } from '@/shared/interfaces/metaobjects/cart/cart.interface'
import type { FC } from 'react'
import CartBar from './bar/CartBar'
import styles from './Cart.module.scss'
import CartCost from './cost/CartCost'
import CartEmpty from './empty/CartEmpty'
import CartFoot from './foot/CartFoot'
import CartItems from './items/CartItems'

const Cart: FC<ICart> = ({ cart: settings }) => {
	const { cart, count, isShow, setIsShow, remove, update, isLoading } =
		useCart()

	const { toggle, ref, buttonRef } = useOutside<HTMLDivElement>(
		isShow,
		setIsShow
	)

	return (
		<>
			<button ref={buttonRef} className={styles.trigger} onClick={toggle}>
				<BagIcon />
				{count > 0 && <span className={styles.count}>{count}</span>}
			</button>
			{isShow && (
				<Portal>
					<div className={styles.overlay}>
						<div ref={ref} className={styles.cart}>
							<div className={styles.head}>
								<h2 className={styles.heading}>Your Bag</h2>
								<button className={styles.close} onClick={toggle}>
									<XIcon />
								</button>
							</div>
							{cart && cart.lines.nodes.length > 0 ? (
								<>
									<div className={styles.content}>
										{settings?.threshold?.value && (
											<CartBar
												cart={cart}
												threshold={Number(settings.threshold.value)}
											/>
										)}
										<CartItems
											items={cart.lines.nodes}
											update={update}
											remove={remove}
										/>
										<CartCost cost={cart.cost} />
									</div>
									<CartFoot cart={cart} />
								</>
							) : (
								<CartEmpty close={toggle} />
							)}
							{isLoading && (
								<div className={styles.layer}>
									<Loader className={styles.loader} />
								</div>
							)}
						</div>
					</div>
				</Portal>
			)}
		</>
	)
}

export default Cart
