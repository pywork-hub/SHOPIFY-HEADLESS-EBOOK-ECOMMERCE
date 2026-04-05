'use client'

import Container from '@/components/common/container/Container'
import type { IPolicyPage } from '@/shared/interfaces/api/page/page.interface'
import type { FC } from 'react'
import styles from './Policy.module.scss'

const Policy: FC<IPolicyPage> = ({ page }) => {
	return (
		<section className={styles.page}>
			<Container className={styles.wrapper} size="md">
				<h1 className={styles.heading}>{page.title}</h1>
				<div
					className={styles.content}
					dangerouslySetInnerHTML={{ __html: page.body }}
				/>
			</Container>
		</section>
	)
}

export default Policy
