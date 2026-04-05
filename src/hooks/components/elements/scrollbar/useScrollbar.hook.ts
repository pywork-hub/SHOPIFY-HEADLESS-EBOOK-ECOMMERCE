import type { IScrollbarHook } from '@/shared/interfaces/hooks/components/elements/scrollbar/scrollbar.interface'
import { useEffect, useRef, useState } from 'react'

export const useScrollbar = ({ direction }: IScrollbarHook) => {
	const containerRef = useRef<HTMLDivElement>(null)
	const thumbRef = useRef<HTMLDivElement>(null)

	const [thumbSize, setThumbSize] = useState(0)
	const [thumbOffset, setThumbOffset] = useState(0)

	useEffect(() => {
		const container = containerRef.current
		if (!container) return

		const updateThumb = () => {
			if (direction === 'vertical') {
				const visibleRatio = container.clientHeight / container.scrollHeight
				setThumbSize(Math.max(visibleRatio * container.clientHeight, 30))
				setThumbOffset(
					(container.scrollTop / container.scrollHeight) *
						container.clientHeight
				)
			} else {
				const visibleRatio = container.clientWidth / container.scrollWidth
				setThumbSize(Math.max(visibleRatio * container.clientWidth, 30))
				setThumbOffset(
					(container.scrollLeft / container.scrollWidth) * container.clientWidth
				)
			}
		}

		updateThumb()
		container.addEventListener('scroll', updateThumb)
		window.addEventListener('resize', updateThumb)

		return () => {
			container.removeEventListener('scroll', updateThumb)
			window.removeEventListener('resize', updateThumb)
		}
	}, [direction])

	const handleDrag = (e: React.PointerEvent<HTMLDivElement>) => {
		e.currentTarget.setPointerCapture(e.pointerId)

		const startPos = direction === 'vertical' ? e.clientY : e.clientX
		const startOffset = thumbOffset

		const onMove = (event: PointerEvent) => {
			const container = containerRef.current
			if (!container) return

			const delta =
				(direction === 'vertical' ? event.clientY : event.clientX) - startPos
			const scrollAmount =
				delta /
				(direction === 'vertical'
					? container.clientHeight
					: container.clientWidth)

			if (direction === 'vertical') {
				container.scrollTop =
					scrollAmount * container.scrollHeight + startOffset
			} else {
				container.scrollLeft =
					scrollAmount * container.scrollWidth + startOffset
			}
		}

		const onUp = () => {
			window.removeEventListener('pointermove', onMove)
			window.removeEventListener('pointerup', onUp)
		}

		window.addEventListener('pointermove', onMove)
		window.addEventListener('pointerup', onUp)
	}

	return {
		containerRef,
		thumbRef,
		handleDrag,
		thumbSize,
		thumbOffset,
	}
}
