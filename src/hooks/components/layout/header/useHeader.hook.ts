import { useState } from 'react'

export const useHeader = () => {
	const [{ isShow, index }, setState] = useState({
		isShow: false,
		index: 0,
	})

	const toggle = () =>
		setState((prev) => ({
			...prev,
			isShow: !prev.isShow,
		}))

	const onSelect = (index: number) =>
		setState({
			isShow: false,
			index,
		})

	return {
		isShow,
		index,
		toggle,
		onSelect,
	}
}
