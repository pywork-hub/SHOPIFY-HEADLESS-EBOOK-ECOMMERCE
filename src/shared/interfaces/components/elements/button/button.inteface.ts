import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { IButton as IApiButton } from '@/shared/interfaces/metaobjects/button/button.interface'

export interface IButton extends IApiButton, IClassName {
	isManually?: boolean
}
