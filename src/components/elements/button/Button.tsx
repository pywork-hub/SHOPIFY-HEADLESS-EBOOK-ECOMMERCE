import type { IButton } from '@/shared/interfaces/components/elements/button/button.inteface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Button.module.scss'

const Button: FC<IButton> = ({ button, isManually, className }) => {
	const classNames = isManually
		? className
		: formatClassName([
				styles.button,
				styles[button.theme?.value as string],
				className,
		  ])

	return (
		<Link
			className={classNames}
			href={button.link?.value as string}
			{...(button.target?.value && {
				target: button.target.value,
			})}
			{...(button.rel?.value && {
				rel: button.rel.value,
			})}
		>
			{button?.label?.value}
		</Link>
	)
}

export default Button
