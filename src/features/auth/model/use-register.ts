import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { registerRequest } from '@/shared/api/requests'
import type { AuthResponse, RegisterRequest } from '@/shared/api/types'
import { useErrorToast } from '@/shared/model/error-toast'
import { dashboardRoutes } from '@/shared/model/routes'

export function useRegister(
	options?: Omit<UseMutationOptions<AuthResponse, Error, RegisterRequest>, 'mutationKey' | 'mutationFn'>
) {
	const toastError = useErrorToast()
	const router = useRouter()

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['register'],
		mutationFn: registerRequest,
		onSuccess: () => {
			toast.success('User registered successfully')
			router.push(dashboardRoutes.root)
		},
		onError: (error: AxiosError) => toastError(error),
		...options
	})

	return { register: mutateAsync, isRegisterPending: isPending }
}
