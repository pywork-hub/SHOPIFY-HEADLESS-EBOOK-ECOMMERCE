import Container from '@/components/common/container/Container'
import type { IContent } from '@/shared/interfaces/components/templates/content/content.interface'
import type { FC } from 'react'
import styles from './Content.module.scss'

const Content: FC<IContent> = ({ content, className }) => {
	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<h1 className={styles.heading}>{content.heading?.value}</h1>
				<div
					className={styles.content}
					dangerouslySetInnerHTML={{
						__html: content.description?.value as string,
					}}
				/>
			</Container>
		</section>
	)
}

export default Content
