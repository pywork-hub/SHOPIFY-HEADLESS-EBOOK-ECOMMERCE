export const getPercent = (currentAmount: number, fullAmount: number) => {
	return Math.round(((fullAmount - currentAmount) / fullAmount) * 100)
}
