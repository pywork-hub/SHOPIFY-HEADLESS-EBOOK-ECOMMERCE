'use client'

import type { ArticleFragment, ContentFragment } from '@/__generated__/shopify/shopify'
import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import Article from '@/components/parts/article/Article'
import Content from '@/components/templates/content/Content'
import { useCurrentBlogCategoryArticles } from '@/hooks/api/blog/article/useCurrentBlogCategoryArticles.hook'
import type { ICurrentBlogCategory } from '@/shared/interfaces/metaobjects/blog/category/category.interface'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './BlogCategory.module.scss'

const BlogCategory: FC<ICurrentBlogCategory> = ({ slug, category }) => {
	const { pagination, articles, isLoading, getMore } =
		useCurrentBlogCategoryArticles({
			slug,
			initialArticles:
				(category.articles?.references?.nodes as ArticleFragment[]) || [],
			pageInfo: category.articles?.references?.pageInfo as any,
		})

	return (
		<>
			<section className={styles.section}>
				<Container className={styles.wrapper}>
					<div className={styles.head}>
						<h2 className={styles.heading}>{category.heading?.value}</h2>
						{category.description?.value && (
							<p className={styles.description}>{category.description.value}</p>
						)}
					</div>
					<div>
						<ul className={styles.tags}>
							{category.tags?.references?.nodes.map((tag, index) => (
								<li key={index}>
									<Link
										className={styles.tag}
										href={PUBLIC_ROUTE.BLOG.TAG(tag.handle)}
									>
										{tag.name?.value}
									</Link>
								</li>
							))}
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
			{category.content?.reference && (
				<Content
					className={styles.content}
					content={category.content.reference as ContentFragment}
				/>
			)}
		</>
	)
}

export default BlogCategory
