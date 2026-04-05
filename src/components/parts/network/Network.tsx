import type { ImageFragment } from '@/__generated__/shopify/shopify'
import File from '@/components/common/file/File'
import type { INetwork } from '@/shared/interfaces/components/parts/network/network.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Network.module.scss'

const Network: FC<INetwork> = ({ network, className }) => {
	return (
		<li className={formatClassName([styles.network, className])}>
			<Link className={styles.link} href={network.link?.value as string}>
				<div className={styles.box}>
					{network.heading?.value && (
						<h5 className={styles.heading}>{network.heading.value}</h5>
					)}
					{network.description?.value && (
						<p className={styles.description}>{network.description.value}</p>
					)}
				</div>
				{network.opacity?.value && (
					<div
						className={styles.overlay}
						style={{
							backgroundColor: `rgba(0, 0, 0, ${network.opacity.value})`,
						}}
					/>
				)}
				{network.file?.reference && (
					<File
						file={network.file.reference}
						attributes={
							(network.file.reference as ImageFragment).image
								? {
										width: 700,
										height: 700,
										alt:
											(network.file.reference as ImageFragment).image
												?.altText ||
											network.heading?.value ||
											'',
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
			</Link>
		</li>
	)
}

export default Network
