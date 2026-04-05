import type { RefObject } from 'react'

export const useScroll = () => {
	const scrollTo = (ref: RefObject<HTMLDivElement | null>) => {
		if (!ref.current) return

		const rect = ref.current.getBoundingClientRect()
		const isVisible =
			rect.top >= 0 &&
			rect.bottom <=
				(window.innerHeight || document.documentElement.clientHeight)

		if (isVisible) return

		const onScrollEnd = () => {
			window.removeEventListener('scrollend', onScrollEnd)
		}
		window.addEventListener('scrollend', onScrollEnd, { once: true })

		const onScroll = () => {
			const rectNow = ref.current!.getBoundingClientRect()

			if (Math.abs(rectNow.top) < 2) {
				window.removeEventListener('scroll', onScroll)
			}
		}
		window.addEventListener('scroll', onScroll)

		ref.current.scrollIntoView({
			behavior: 'smooth',
			block: 'center',
		})
	}

	return { scrollTo }
}
