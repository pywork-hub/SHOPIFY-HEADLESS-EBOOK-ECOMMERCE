import type { ImageFragment } from '@/__generated__/shopify/shopify'
import { PUBLIC_ROUTE } from '@/base/route/route.base'
import File from '@/components/common/file/File'
import type { IArticle } from '@/shared/interfaces/components/parts/article/article.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Article.module.scss'

const Article: FC<IArticle> = ({ className, article }) => {
	return (
		<li className={formatClassName([styles.article, className])}>
			<Link
				className={styles.link}
				href={PUBLIC_ROUTE.BLOG.ARTICLE(article.handle)}
			>
				<div className={styles.media}>
					{article.poster?.reference && (
						<File
							file={article.poster.reference}
							attributes={
								(article.poster.reference as ImageFragment).image
									? {
											width: 440,
											height: 550,
											alt:
												(article.poster.reference as ImageFragment).image
													?.altText || article.heading?.value,
											decoding: 'async',
											loading: 'lazy',
									  }
									: {
											muted: true,
											autoPlay: true,
											loop: true,
											playsInline: true,
											preload: 'none',
									  }
							}
						/>
					)}
				</div>
				<div className={styles.details}>
					<h3 className={styles.name}>{article.heading?.value}</h3>
					<div
						className={styles.excerpt}
						dangerouslySetInnerHTML={{ __html: article.excerpt?.value || [] }}
					/>
				</div>
			</Link>
		</li>
	)
}

export default Article
