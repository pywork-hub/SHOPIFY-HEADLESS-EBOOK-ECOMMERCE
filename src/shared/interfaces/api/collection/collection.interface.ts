import type { CurrentCollectionQuery } from '@/__generated__/shopify/shopify'
import type { TypeCollection } from '@/shared/types/api/collection/collection.type'
import type { IClassName } from '../../common/class-name/class-name.interface'
import type { ISlug } from '../../common/param/param.interface'
import type { IContent } from '../../metaobjects/content/content.interface'

export interface ICollection extends IClassName {
	collection: TypeCollection
}

export interface ICurrentCollection extends IContent, ISlug {
	collection: NonNullable<CurrentCollectionQuery['collection']>
}

export interface ICurrentCollectionSchema
	extends Omit<
			NonNullable<CurrentCollectionQuery['collection']>,
			'banner' | 'content' | 'opacity'
		>,
		ISlug {}
