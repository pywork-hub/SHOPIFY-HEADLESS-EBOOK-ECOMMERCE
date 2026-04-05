import type {
	AccordionFragment,
	BannerFragment,
	ContentFragment,
	MarqueeFragment,
	SliderFragment,
} from '@/__generated__/shopify/shopify'
import Accordion from '@/components/templates/accordion/Accordion'
import Banner from '@/components/templates/banner/Banner'
import Collection from '@/components/templates/collection/Collection'
import Content from '@/components/templates/content/Content'
import type { IHomePage } from '@/shared/interfaces/api/page/page.interface'
import type { FC } from 'react'
import styles from './Home.module.scss'
import HomeMarquee from './marquee/HomeMarquee'

const Home: FC<IHomePage> = ({ page }) => {
	return (
		<>
			{page?.body?.references?.nodes.map(({ type, ...item }, index) =>
				type === 'banner' ? (
					<Banner
						key={index}
						className={styles.banner}
						banner={item as BannerFragment}
					/>
				) : type === 'collection' ? (
					<Collection
						key={index}
						className={styles.collection}
						collection={item as SliderFragment}
					/>
				) : type === 'marquee' ? (
					<HomeMarquee key={index} marquee={item as MarqueeFragment} />
				) : type === 'accordion' ? (
					<Accordion
						key={index}
						className={styles.accordion}
						accordion={item as AccordionFragment}
						size="full"
					/>
				) : (
					<Content
						key={index}
						className={styles.content}
						content={item as ContentFragment}
					/>
				)
			)}
		</>
	)
}

export default Home
