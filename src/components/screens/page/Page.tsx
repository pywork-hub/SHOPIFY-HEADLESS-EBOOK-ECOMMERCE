'use client'

import Container from '@/components/common/container/Container'
import type { IPage } from '@/shared/interfaces/api/page/page.interface'
import type { FC } from 'react'
import styles from './Page.module.scss'

const Page: FC<IPage> = ({ page }) => {
	return (
		<section className={styles.page}>
			<Container className={styles.wrapper} size="md">
				{page.heading?.value && (
					<h1 className={styles.heading}>{page.heading?.value}</h1>
				)}
				<div
					className={styles.content}
					dangerouslySetInnerHTML={{ __html: page.content?.value || '' }}
				/>
			</Container>
		</section>
	)
}

export default Page
