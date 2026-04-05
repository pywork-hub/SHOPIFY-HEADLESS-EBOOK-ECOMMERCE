import type { AccordionFragment } from '@/__generated__/shopify/shopify'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import { IContainer } from '../../common/container/container.interface'

export interface IAccordion extends Pick<IContainer, 'size'>, IClassName {
	accordion: AccordionFragment
}
