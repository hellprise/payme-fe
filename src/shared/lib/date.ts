export const formatDate = (date: string | Date, options?: Intl.DateTimeFormatOptions) => {
	return new Date(date).toLocaleDateString('en-US', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
		...options
	})
}

export const getDaysUntil = (date: string | Date) => {
	const now = new Date()
	const target = new Date(date)
	const diff = target.getTime() - now.getTime()
	return Math.ceil(diff / (1000 * 60 * 60 * 24)) // 7 days before expiration
}
