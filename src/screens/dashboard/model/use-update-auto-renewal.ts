import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { toast } from 'sonner'

import { updateAutoRenewal } from '@/shared/api/requests'
import type { UpdateAutoRenewalRequest, UpdateAutoRenewalResponse } from '@/shared/api/types'
import { useErrorToast } from '@/shared/model/error-toast'

export function useUpdateAutoRenewal(
	options?: Omit<
		UseMutationOptions<UpdateAutoRenewalResponse, Error, UpdateAutoRenewalRequest>,
		'mutationKey' | 'mutationFn'
	>
) {
	const toastError = useErrorToast()

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['update-auto-renewal'],
		mutationFn: updateAutoRenewal,
		onSuccess: () => {
			toast.success('Auto-renewal updated successfully')
		},
		onError: (error: AxiosError) => toastError(error),
		...options
	})

	return { updateAutoRenewal: mutateAsync, isUpdateAutoRenewalPending: isPending }
}
