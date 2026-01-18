import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { toast } from 'sonner'

import { initPayment } from '@/shared/api/requests'
import type { InitPaymentRequest, InitPaymentResponse } from '@/shared/api/types'
import { useErrorToast } from '@/shared/model/error-toast'

export function useInitPayment(
	options?: Omit<UseMutationOptions<InitPaymentResponse, Error, InitPaymentRequest>, 'mutationKey' | 'mutationFn'>
) {
	const toastError = useErrorToast()

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['init-payment'],
		mutationFn: initPayment,
		onSuccess: (data: InitPaymentResponse) => {
			toast.success('Payment started successfully')
			window.open(data.url, '_blank')
		},
		onError: (error: AxiosError) => toastError(error),
		...options
	})

	return { initPayment: mutateAsync, isInitPaymentPending: isPending }
}
