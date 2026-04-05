import type { AccordionItemFragment } from '@/__generated__/shopify/shopify'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IAccordion extends IClassName {
	accordion: AccordionItemFragment
	isOpened?: boolean
}
