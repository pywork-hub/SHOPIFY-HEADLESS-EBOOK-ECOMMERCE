import type { ImageFragment } from '@/__generated__/shopify/shopify'
import Container from '@/components/common/container/Container'
import File from '@/components/common/file/File'
import Button from '@/components/elements/button/Button'
import type { IBanner } from '@/shared/interfaces/components/templates/banner/banner.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Banner.module.scss'

const Banner: FC<IBanner> = ({ banner, className }) => {
	return (
		<section
			className={formatClassName([
				styles.section,
				styles[banner.theme?.value as string],
				className,
			])}
		>
			<Container
				className={formatClassName([
					styles.wrapper,
					styles[banner.size?.value as string],
				])}
			>
				<div className={styles.box}>
					{banner.caption?.value && (
						<div
							className={styles.caption}
							dangerouslySetInnerHTML={{ __html: banner.caption.value }}
						/>
					)}
					{banner.heading?.value && (
						<div
							className={styles.heading}
							dangerouslySetInnerHTML={{ __html: banner.heading.value }}
						/>
					)}
					{banner.description?.value && (
						<div
							className={styles.description}
							dangerouslySetInnerHTML={{ __html: banner.description.value }}
						/>
					)}
					{banner.button?.reference && (
						<Button
							className={styles.button}
							button={banner.button.reference}
						/>
					)}
				</div>
			</Container>
			{banner.opacity?.value && (
				<div
					className={styles.overlay}
					style={{ backgroundColor: `rgba(0, 0, 0, ${banner.opacity.value})` }}
				/>
			)}
			{banner?.file?.reference && (
				<File
					file={banner.file.reference}
					attributes={
						(banner.file.reference as ImageFragment).image
							? {
									width: 1920,
									height: banner.size?.value === 'lg' ? 800 : 600,
									alt:
										(banner.file.reference as ImageFragment).image?.altText ||
										banner.heading?.value ||
										'',
										...(banner.mobileFile?.reference && {
											sources: [
												{ srcSet: (banner.mobileFile.reference as ImageFragment).image?.url, media: '(max-width: 600px)' },
												{ srcSet: (banner.file.reference as ImageFragment).image?.url, media: '(min-width: 601px)' }
											]
										}),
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
			)}
		</section>
	)
}

export default Banner
