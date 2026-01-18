import { useQuery } from '@tanstack/react-query'

import { getAllUserPayments } from '@/shared/api/requests'

export const useAllUserPayments = () => {
	const { data, isPending, isError, error, refetch } = useQuery({
		queryKey: ['payments', 'all-user-payments'],
		queryFn: getAllUserPayments,
		retry: false
	})

	return {
		payments: data,
		isPaymentsLoading: isPending,
		isPaymentsError: isError,
		paymentsError: error,
		refreshPayments: refetch
	}
}
