import type {
	MenuQuery,
	SocialItemFragment,
} from '@/__generated__/shopify/shopify'
import type { ICart } from '../../metaobjects/cart/cart.interface'
import type { IMarquee } from '../../metaobjects/marquee/marquee.interface'
import type { ISearch } from '../../metaobjects/search/search.interface'

export interface IHeaderMenu extends IMarquee, ISearch, ICart {
	menu: MenuQuery['header']
}

export interface IFooterMenu {
	menu: MenuQuery['footer']
	socialItems: SocialItemFragment[]
}
