'use client'

import type {
	ArticleFragment,
	ContentFragment,
} from '@/__generated__/shopify/shopify'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import Article from '@/components/parts/article/Article'
import Content from '@/components/templates/content/Content'
import { useCurrentBlogTagArticles } from '@/hooks/api/blog/article/useCurrentBlogTagArticles.hook'
import type { ICurrentBlogTag } from '@/shared/interfaces/metaobjects/blog/tag/tag.interface'
import type { FC } from 'react'
import styles from './BlogTag.module.scss'

const BlogTag: FC<ICurrentBlogTag> = ({ slug, tag }) => {
	const { pagination, articles, isLoading, getMore } =
		useCurrentBlogTagArticles({
			slug,
			initialArticles:
				(tag.articles?.references?.nodes as ArticleFragment[]) || [],
			pageInfo: tag.articles?.references?.pageInfo as any,
		})

	return (
		<>
			<section className={styles.section}>
				<Container className={styles.wrapper}>
					<div className={styles.head}>
						<h2 className={styles.heading}>{tag.heading?.value}</h2>
						{tag.description?.value && (
							<p className={styles.description}>{tag.description.value}</p>
						)}
					</div>
					<div className={styles.catalog}>
						{articles.length > 0 ? (
							<>
								<ul className={styles.articles}>
									{articles.map((article, index) => (
										<Article
											key={index}
											className={styles.article}
											article={article}
										/>
									))}
								</ul>
								{pagination.hasNextPage &&
									(isLoading ? (
										<div className={styles.more}>
											<Loader className={styles.loader} />
										</div>
									) : (
										<button
											className={styles.more}
											onClick={async () => await getMore()}
										>
											Load More
										</button>
									))}
							</>
						) : (
							<div className={styles.empty}>
								Looks like there’s nothing here yet.
							</div>
						)}
					</div>
				</Container>
			</section>
			{tag.content?.reference && (
				<Content
					className={styles.content}
					content={tag.content.reference as ContentFragment}
				/>
			)}
		</>
	)
}

export default BlogTag
