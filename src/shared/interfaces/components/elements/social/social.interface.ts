import type { SocialItemFragment } from '@/__generated__/shopify/shopify'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ISocial extends IClassName {
	items: SocialItemFragment[]
}
