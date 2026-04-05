import Container from '@/components/common/container/Container'
import AccordionItem from '@/components/elements/accordion/Accordion'
import type { IAccordion } from '@/shared/interfaces/components/templates/accordion/accordion.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Accordion.module.scss'

const Accordion: FC<IAccordion> = ({
	className,
	size = 'screen',
	accordion,
}) => {
	return (
		<section className={formatClassName([className])}>
			<Container size={size}>
				{accordion.heading?.value && (
					<h2 className={styles.heading}>{accordion.heading.value}</h2>
				)}
				<ul className={styles.accordions}>
					{accordion.items?.references?.nodes.map((accordion, index) => (
						<AccordionItem
							key={index}
							className={styles.accordion}
							accordion={accordion}
						/>
					))}
				</ul>
			</Container>
		</section>
	)
}

export default Accordion
