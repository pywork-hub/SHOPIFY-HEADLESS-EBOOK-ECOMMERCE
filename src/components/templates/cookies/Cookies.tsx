'use client'

import Container from '@/components/common/container/Container'
import CookieIcon from '@/components/icons/other/CookieIcon'
import { useCookiesStore } from '@/store/cookies/cookies.store'
import type { FC } from 'react'
import styles from './Cookies.module.scss'

const Cookies: FC = () => {
	const { isAccepted, isHydrated, accept, decline } = useCookiesStore()

	return (
		isHydrated &&
		!isAccepted && (
			<Container className={styles.overlay}>
				<div className={styles.cookies}>
					<Container className={styles.box}>
						<div className={styles.icon}>
							<CookieIcon />
						</div>
						<div className={styles.description}>
							This website uses cookies to ensure you get the best experience.
						</div>
						<div className={styles.buttons}>
							<button className={styles.button} onClick={accept}>
								Accept
							</button>
							<button className={styles.button} onClick={decline}>
								Decline
							</button>
						</div>
					</Container>
				</div>
			</Container>
		)
	)
}

export default Cookies
