import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { IScrollbarHook } from '@/shared/interfaces/hooks/components/elements/scrollbar/scrollbar.interface'
import type { AllHTMLAttributes, PropsWithChildren } from 'react'

export interface IScrollbar
	extends PropsWithChildren<IClassName>,
		IScrollbarHook,
		AllHTMLAttributes<HTMLDivElement> {
	boxClassName?: string
	trackClassName?: string
	thumbClassName?: string
}
