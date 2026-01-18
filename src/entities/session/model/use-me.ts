import { useQuery } from '@tanstack/react-query'

import { getMe } from '@/shared/api/requests'

export const useMe = () => {
	const { data, isPending, isError, error, refetch } = useQuery({
		queryKey: ['session', 'me'],
		queryFn: getMe,
		retry: false
	})

	return { user: data, isUserLoading: isPending, isUserError: isError, userError: error, refreshUser: refetch }
}
