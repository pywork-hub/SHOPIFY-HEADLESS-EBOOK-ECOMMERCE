import type { IHeaderMenu } from '@/shared/interfaces/api/menu/menu.interface'

export interface IHeaderNavigation {
	menu: NonNullable<IHeaderMenu['menu']>
	initialIndex?: number
	onClick: () => void
	onSelect?: (index: number) => void
}
