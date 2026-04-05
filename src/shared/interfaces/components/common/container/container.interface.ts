import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { PropsWithChildren } from 'react'

export interface IContainer extends PropsWithChildren<IClassName> {
	size?: 'screen' | 'full' | 'md' | 'sm'
}
