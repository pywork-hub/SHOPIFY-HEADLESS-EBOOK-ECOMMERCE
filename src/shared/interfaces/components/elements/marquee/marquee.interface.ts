import type { MarqueeFragment } from '@/__generated__/shopify/shopify'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IMarquee extends IClassName {
	marquee: MarqueeFragment
	listClassName?: string
	itemClassName?: string
}
