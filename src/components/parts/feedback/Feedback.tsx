import Image from '@/components/common/image/Image'
import Rating from '@/components/elements/rating/Rating'
import Scrollbar from '@/components/elements/scrollbar/Scrollbar'
import BadgeCheckIcon from '@/components/icons/other/BadgeCheckIcon'
import type { IFeedback } from '@/shared/interfaces/components/parts/feedback/feedback.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatDate } from '@/utils/formats/date/format-date.util'
import type { FC } from 'react'
import styles from './Feedback.module.scss'

const Feedback: FC<IFeedback> = ({ feedback, className }) => {
	return (
		<li className={formatClassName([styles.feedback, className])}>
			<div className={styles.verified}>
				<BadgeCheckIcon />
				<span>Verified buyer</span>
			</div>
			<div className={styles.card}>
				<div className={styles.head}>
					<div className={styles.rating}>
						<div className={styles.summary}>{feedback.rating}</div>
						<Rating className={styles.stars} rating={feedback.rating} />
					</div>
					{/* <div className={styles.time}>
						{formatDate(feedback.created_at, 'ago')}
					</div> */}
				</div>
				<p className={styles.description}>{feedback.body}</p>
				{feedback.pictures.length > 0 && (
					<Scrollbar
						className={styles.scrollbar}
						boxClassName={styles.description}
						trackClassName={styles.track}
						thumbClassName={styles.thumb}
						direction="horizontal"
					>
						<ul className={styles.pictures}>
							{feedback.pictures.map(({ urls }, index) => (
								<li key={index} className={styles.picture}>
									<div className={styles.media}>
										<Image
											src={`${urls.original}_800x800q100.jpg_.avif`}
											width={600}
											height={800}
											decoding="async"
											loading="lazy"
											alt=""
										/>
									</div>
								</li>
							))}
						</ul>
					</Scrollbar>
				)}
			</div>
		</li>
	)
}

export default Feedback
