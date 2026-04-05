'use client'

import type {
	ArticleFragment,
	ContentFragment,
} from '@/__generated__/shopify/shopify'
import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import Article from '@/components/parts/article/Article'
import Content from '@/components/templates/content/Content'
import { useBlogPageArticles } from '@/hooks/api/blog/article/useBlogPageArticles.hook'
import type { IBlogPage } from '@/shared/interfaces/api/page/page.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './BlogExplore.module.scss'

const BlogExplore: FC<IBlogPage> = ({ page }) => {
	const { pagination, articles, isLoading, getMore } = useBlogPageArticles({
		initialArticles: (page.articles.nodes as ArticleFragment[]) || [],
		pageInfo: page.articles.pageInfo,
	})

	return (
		<>
			<section className={styles.section}>
				<Container className={styles.wrapper}>
					<div className={styles.head}>
						<h2 className={styles.heading}>{page.blog?.heading?.value}</h2>
						{page.blog?.description?.value && (
							<p className={styles.description}>
								{page.blog.description.value}
							</p>
						)}
					</div>
					<div>
						<ul className={styles.categories}>
							<li>
								<div
									className={formatClassName([styles.category, styles.picked])}
								>
									Explore
								</div>
							</li>
							{page.blog?.categories?.references?.nodes.map(
								(category, index) => (
									<li key={index}>
										<Link
											className={styles.category}
											href={PUBLIC_ROUTE.BLOG.CATEGORY(category.handle)}
										>
											{category.name?.value}
										</Link>
									</li>
								)
							)}
						</ul>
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
					</div>
				</Container>
			</section>
			{page.blog?.content?.reference && (
				<Content
					className={styles.content}
					content={page.blog.content.reference as ContentFragment}
				/>
			)}
		</>
	)
}

export default BlogExplore
