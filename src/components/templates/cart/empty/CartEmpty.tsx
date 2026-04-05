import { PUBLIC_ROUTE } from '@/base/route/route.base'
import type { IClose } from '@/shared/interfaces/common/global/global.interface'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './CartEmpty.module.scss'

const CartEmpty: FC<IClose> = ({ close }) => {
	return (
		<div className={styles.empty}>
			<div className={styles.box}>
				<h2 className={styles.heading}>Your bag is empty</h2>
				<p className={styles.description}>There are no products in your bag</p>
				<Link
					className={styles.button}
					href={PUBLIC_ROUTE.COLLECTION.ALL}
					onClick={close}
				>
					Shop Now
				</Link>
			</div>
		</div>
	)
}

export default CartEmpty
