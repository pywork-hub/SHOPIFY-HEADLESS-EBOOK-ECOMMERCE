import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import File from '@/components/common/file/File'
import Collection from '@/components/templates/collection/Collection'
import type { ICurrentBlogArticle } from '@/shared/interfaces/metaobjects/blog/article/article.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatDate } from '@/utils/formats/date/format-date.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './BlogArticle.module.scss'
import BlogArticleContent from './content/BlogArticleContent'

const BlogArticle: FC<ICurrentBlogArticle> = ({ article }) => {
	const length = article.relatedArticles?.references?.nodes.length || 0

	return (
		<>
			<section className={styles.section}>
				<Container className={styles.head}>
					{article.categories.references?.nodes.length ? (
						<ul className={styles.categories}>
							{article.categories?.references?.nodes.map((category) => (
								<li key={category.handle}>
									<Link
										className={styles.category}
										href={PUBLIC_ROUTE.BLOG.CATEGORY(category.handle)}
									>
										{category.name?.value}
									</Link>
								</li>
							))}
						</ul>
					) : (
						''
					)}
					<h1 className={styles.heading}>{article.heading.value}</h1>
					<ul className={styles.terms}>
						<li className={styles.term}>
							{formatDate(article.publishedAt.value)}
						</li>
						<li className={styles.term}>
							Last Edited {formatDate(article.updatedAt)}
						</li>
					</ul>
					{article.tags.references?.nodes.length ? (
						<ul className={styles.tags}>
							{article.tags?.references?.nodes.map((tag) => (
								<li key={tag.handle}>
									<Link
										className={styles.tag}
										href={PUBLIC_ROUTE.BLOG.TAG(tag.handle)}
									>
										{tag.name?.value}
									</Link>
								</li>
							))}
						</ul>
					) : (
						''
					)}
				</Container>
			</section>
			<section className={styles.section}>
				<Container className={styles.content}>
					{article.banner?.reference && (
						<div className={styles.banner}>
							<File
								file={article.banner.reference}
								attributes={
									article.banner.reference.image
										? {
												width: '100%',
												height: 'auto',
												alt:
													article.banner.reference.image?.altText ||
													article.heading.value,
												decoding: 'sync',
												loading: 'eager',
										  }
										: {
												muted: true,
												autoPlay: true,
												loop: true,
												playsInline: true,
												preload: 'auto',
										  }
								}
							/>
						</div>
					)}
					{article.intro?.value && (
						<p className={styles.intro}>{article.intro.value}</p>
					)}
					<BlogArticleContent article={article} />
				</Container>
			</section>
			{length > 0 && (
				<Collection
					className={formatClassName([styles.section, styles.related])}
					collection={{
						heading: {
							value: 'You may like',
						},
						articles: article.relatedArticles,
					}}
				/>
			)}
		</>
	)
}

export default BlogArticle
