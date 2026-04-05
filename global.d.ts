export {}

declare global {
	interface Window {
		pintrk?: {
			(command: string, eventName?: string, data?: Record<string, any>): void
			queue?: any[]
			version?: string
		}
	}
}
