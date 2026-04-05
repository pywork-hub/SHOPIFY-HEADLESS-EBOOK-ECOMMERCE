import type { ISliderHook } from '@/shared/interfaces/hooks/components/templates/slider/slider.interface'
import { useEffect, useRef, useState } from 'react'

export const useSlider = ({ count, isMultiple, isProgress }: ISliderHook) => {
	const [step, setStep] = useState(0)
	const [progress, setProgress] = useState(0)
	const ref = useRef<HTMLUListElement>(null)

	const isFirst = step === 0
	const isEnd = step >= (isMultiple ? count - 4 : count - 1)
	const GAP = isMultiple ? 8 : 0

	const scroll = (toStep: number) => {
		const slider = ref.current
		if (!slider) return

		let left = 0
		for (let i = 0; i < toStep; i++) {
			const child = slider.children[i] as HTMLElement
			left += child.offsetWidth + GAP
		}

		slider.scrollTo({ left, behavior: 'smooth' })
	}

	const onPrev = () => {
		if (isFirst) return
		const newStep = step - 1
		scroll(newStep)
		setStep(newStep)
	}

	const onNext = () => {
		if (isEnd) return
		const newStep = step + 1
		scroll(newStep)
		setStep(newStep)
	}

	useEffect(() => {
		if (!isProgress || !ref.current) return

		const slider = ref.current

		const handleScroll = () => {
			const scrollLeft = slider.scrollLeft
			const maxScroll = slider.scrollWidth - slider.clientWidth
			const percent = maxScroll === 0 ? 0 : (scrollLeft / maxScroll) * 100
			setProgress(percent)
		}

		slider.addEventListener('scroll', handleScroll)
		handleScroll()

		return () => slider.removeEventListener('scroll', handleScroll)
	}, [isProgress])

	return {
		step,
		progress,
		isFirst,
		isEnd,
		ref,
		onPrev,
		onNext,
	}
}
