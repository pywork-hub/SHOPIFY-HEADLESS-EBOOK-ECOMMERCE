import type { IZoomHook } from '@/shared/interfaces/hooks/helpers/zoom/zoom.interface'
import { useState } from 'react'
import { useToggleScrollBar } from '../toggle-scrollbar/useToggleScrollBar.hook'

export const useZoom = ({ ref }: IZoomHook) => {
	const [isZoom, setIsZoom] = useState(false)
	const [position, setPosition] = useState({ x: 0, y: 0 })
	const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(
		null
	)
	const [activeEl, setActiveEl] = useState<HTMLElement | null>(null)

	const scale = 1.75

	const toggleZoom = (el: HTMLElement) => {
		if (isZoom && activeEl === el) {
			setIsZoom(false)
			setActiveEl(null)
			setPosition({ x: 0, y: 0 })

			if (window.innerWidth <= 1000) {
				useToggleScrollBar(false)
			}

			return
		}

		setActiveEl(el)
		setIsZoom(true)
		setPosition({ x: 0, y: 0 })

		if (window.innerWidth <= 1000) {
			useToggleScrollBar(true)
		}
	}

	const handleMouseMove = (e: React.MouseEvent<HTMLLIElement, MouseEvent>) => {
		if (!isZoom || e.currentTarget !== activeEl) return

		const rect = e.currentTarget.getBoundingClientRect()
		const offsetX = e.clientX - (rect.left + rect.width / 2)
		const offsetY = e.clientY - (rect.top + rect.height / 2)

		const maxX = (rect.width * (scale - 1)) / 2
		const maxY = (rect.height * (scale - 1)) / 2

		const clampedX = Math.max(-maxX, Math.min(maxX, -offsetX))
		const clampedY = Math.max(-maxY, Math.min(maxY, -offsetY))

		setPosition({ x: clampedX, y: clampedY })
	}

	const handleTouchStart = (e: React.TouchEvent<HTMLLIElement>) => {
		if (!isZoom || e.currentTarget !== activeEl) return

		const touch = e.touches[0]

		setDragStart({
			x: touch.clientX - position.x,
			y: touch.clientY - position.y,
		})
	}

	const handleTouchMove = (e: React.TouchEvent<HTMLLIElement>) => {
		if (!isZoom || !dragStart || e.currentTarget !== activeEl) {
			return
		}

		e.preventDefault()

		const touch = e.touches[0]

		const rect = e.currentTarget.getBoundingClientRect()
		const maxX = (rect.width * (scale - 1)) / 2
		const maxY = (rect.height * (scale - 1)) / 2

		let nextX = touch.clientX - dragStart.x
		let nextY = touch.clientY - dragStart.y

		nextX = Math.max(-maxX, Math.min(maxX, nextX))
		nextY = Math.max(-maxY, Math.min(maxY, nextY))

		setPosition({ x: nextX, y: nextY })
	}

	const handleTouchEnd = () => {
		setDragStart(null)
	}

	return {
		activeEl,
		scale,
		isZoom,
		position,
		toggleZoom,
		handleMouseMove,
		handleTouchStart,
		handleTouchMove,
		handleTouchEnd,
	}
}
