'use client'

import ChevronDownIcon from '@/components/icons/other/ChevronDownIcon'
import type { IAccordion } from '@/shared/interfaces/components/elements/accordion/accordion.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { useState, type FC } from 'react'
import styles from './Accordion.module.scss'

const Accordion: FC<IAccordion> = ({ className, accordion, isOpened }) => {
	const [isShow, setIsShow] = useState(isOpened)

	return (
		<li className={formatClassName([styles.accordion, className])}>
			<button
				className={formatClassName([styles.trigger, isShow && styles.active])}
				onClick={() => setIsShow(!isShow)}
			>
				<span>{accordion.heading?.value}</span>
				<ChevronDownIcon />
			</button>
			{isShow && (
				<div
					className={styles.description}
					dangerouslySetInnerHTML={{
						__html: accordion.description?.value as string,
					}}
				/>
			)}
		</li>
	)
}

export default Accordion
