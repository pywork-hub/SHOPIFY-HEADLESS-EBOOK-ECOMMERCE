export const replaceImageSize = (url: string, newSize: string) => {
	return url.replace(/_(\d+)x(\d+)/, `_${newSize}`)
}
