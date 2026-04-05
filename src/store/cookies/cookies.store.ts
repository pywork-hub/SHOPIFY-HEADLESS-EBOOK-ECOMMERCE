import { useToggleScrollBar } from '@/hooks/helpers/toggle-scrollbar/useToggleScrollBar.hook'
import { EnumStorage } from '@/shared/enums/storage/storage.enum'
import type { ICookiesStore } from '@/shared/interfaces/store/cookies/cookies-store.interface'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCookiesStore = create<ICookiesStore>()(
	persist(
		(set) => ({
			isAccepted: null,
			isHydrated: false,
			setIsHydrated: (isHydrated) => set({ isHydrated }),
			accept: () => {
				set({ isAccepted: true })
				useToggleScrollBar(false)
			},
			decline: () => {
				set({ isAccepted: false })
				useToggleScrollBar(false)
			},
		}),
		{
			name: EnumStorage.COOKIES,
			onRehydrateStorage: () => (state) => {
				state?.setIsHydrated(true)
			},
		}
	)
)
