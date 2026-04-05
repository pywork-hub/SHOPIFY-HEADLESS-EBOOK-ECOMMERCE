import { EnumStorage } from '@/shared/enums/storage/storage.enum'
import type { IHistoryStore } from '@/shared/interfaces/store/history/history-store.interface'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useHistoryStore = create<IHistoryStore>()(
	persist(
		(set, get) => ({
			products: [],

			add: (product) => {
				const { products } = get()

				const isExist = products.some((p) => p.slug === product.slug)

				if (isExist) return

				set({
					products: [product, ...products].slice(0, 15),
				})
			},

			clear: () => {
				set({ products: [] })
			},
		}),
		{
			name: EnumStorage.HISTORY,
		}
	)
)
