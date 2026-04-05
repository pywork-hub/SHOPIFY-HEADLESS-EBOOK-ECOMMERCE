import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { INetwork as IApiNetwork } from '@/shared/interfaces/metaobjects/network/network.interface'

export interface INetwork extends IApiNetwork, IClassName {}
