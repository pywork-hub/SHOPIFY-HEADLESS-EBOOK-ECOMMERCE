import File from '@/components/common/file/File'
import Button from '@/components/elements/button/Button'
import Accordion from '@/components/templates/accordion/Accordion'
import Collection from '@/components/templates/collection/Collection'
import type { ICurrentBlogArticle } from '@/shared/interfaces/metaobjects/blog/article/article.interface'
import { parseBlogArticle } from '@/utils/parsers/blog/article/parse-blog-article.util'
import type { FC } from 'react'
import styles from './BlogArticleContent.module.scss'

const BlogArticleContent: FC<ICurrentBlogArticle> = ({ article }) => {
	const blocks = parseBlogArticle({
		article,
	})

	return (
		<div className={styles.content}>
			{blocks.map((block, idx) => {
				switch (block.type) {
					case 'button': {
						const { data } = block

						return data.variant === 'section' ? (
							<section key={idx} className={styles.section}>
								<Button
									className={styles.button}
									button={data.button}
									{...data.attributes}
								/>
							</section>
						) : (
							<div key={idx} className={styles.box}>
								<Button
									className={styles.button}
									button={data.button}
									{...data.attributes}
								/>
							</div>
						)
					}
					case 'file': {
						const { data } = block

						return (
							<File key={idx} file={data.file} attributes={data.attributes} />
						)
					}
					case 'collection': {
						const { data } = block

						return (
							<Collection
								key={idx}
								className={styles.collection}
								collection={data.collection}
							/>
						)
					}
					case 'accordion': {
						const { data } = block

						return (
							<Accordion
								key={idx}
								className={styles.section}
								accordion={data.accordion}
							/>
						)
					}
					case 'video':
					case 'p':
					case 'blockquote':
					case 'div':
					case 'h1':
					case 'h2':
					case 'h3':
					case 'h4':
					case 'h5':
					case 'ul':
					case 'ol':
					case 'iframe':
					case 'table': {
						return (
							<block.type
								key={idx}
								dangerouslySetInnerHTML={{ __html: block.content }}
								{...block.attributes}
							/>
						)
					}
					case 'img': {
						return <img key={idx} {...block.attributes} />
					}
					default:
						return null
				}
			})}
		</div>
	)
}

export default BlogArticleContent
