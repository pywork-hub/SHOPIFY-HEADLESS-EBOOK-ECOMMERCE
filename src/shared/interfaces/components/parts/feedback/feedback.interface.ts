import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { TypeFeedback } from '@/shared/types/api/feedback/feedback.type'

export interface IFeedback extends IClassName {
	feedback: TypeFeedback
}
