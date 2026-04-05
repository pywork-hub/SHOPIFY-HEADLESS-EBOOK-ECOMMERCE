import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { PropsWithChildren, RefObject } from 'react'

export interface ISlider extends PropsWithChildren<IClassName> {
	ref: RefObject<HTMLUListElement | null>
}

export interface ISliderArrows {
	prevClassName?: string
	nextClassName?: string
	isFirst: boolean
	isEnd: boolean
	onPrev: () => void
	onNext: () => void
}

export interface ISliderProgress extends IClassName {
	progress: number
}
