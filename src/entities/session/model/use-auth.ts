import { useSyncExternalStore } from 'react'

import { getAccessToken } from '@/shared/lib/cookie'

export const useAuth = () => {
	const isAuthorized = useSyncExternalStore(
		() => () => {},
		() => (typeof window !== 'undefined' ? Boolean(getAccessToken()) : false),
		() => false
	)

	return { isAuthorized }
}
