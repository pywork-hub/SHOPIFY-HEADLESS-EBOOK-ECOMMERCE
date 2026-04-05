import type { DetailedHTMLProps, ImgHTMLAttributes } from 'react'

export interface IImage
	extends DetailedHTMLProps<
		ImgHTMLAttributes<HTMLImageElement>,
		HTMLImageElement
	> {
	src: string
	width: number
	height: number
	alt: string
	sources?: { srcSet: string; media: string }[]
	decoding: 'sync' | 'async'
	loading: 'eager' | 'lazy'
}
