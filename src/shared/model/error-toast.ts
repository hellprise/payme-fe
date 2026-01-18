import { toast } from 'sonner'

import { errorCatch } from '../api/error-catch'

export function useErrorToast() {
	const givenToast = (error: unknown) => {
		toast.error('An error occurred', {
			description: errorCatch(error)
		})
	}

	return givenToast
}
