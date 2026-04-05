import { BRAND_NAME } from '@/base/global/global.base'
import Container from '@/components/common/container/Container'
import PaymentMethods from '@/components/elements/payment-methods/PaymentMethods'
import Social from '@/components/elements/social/Social'
import type { IFooterMenu } from '@/shared/interfaces/api/menu/menu.interface'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Footer.module.scss'

const Footer: FC<IFooterMenu> = ({ menu, socialItems }) => {
	return (
		<footer className={styles.footer}>
			<Container className={styles.content}>
				{menu && (
					<div className={styles.cols}>
						{menu.items.map((item, index) => (
							<div key={index} className={styles.col}>
								{item.url.includes('/empty') && (
									<div className={styles.heading}>{item.title}</div>
								)}
								<ul className={styles.list}>
									{item.items.map((subItem, subIndex) => (
										<li key={subIndex} className={styles.item}>
											<Link className={styles.link} href={subItem.url}>
												{subItem.title}
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				)}
				{socialItems.length > 0 && (
					<Social className={styles.social} items={socialItems} />
				)}
			</Container>
			<Container className={styles.bottom}>
				<p className={styles.copyright}>© 2025 {BRAND_NAME}</p>
				<PaymentMethods className={styles.methods} />
			</Container>
		</footer>
	)
}

export default Footer
