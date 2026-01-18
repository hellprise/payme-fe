import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { loginRequest } from '@/shared/api/requests'
import type { AuthResponse, LoginRequest } from '@/shared/api/types'
import { useErrorToast } from '@/shared/model/error-toast'
import { dashboardRoutes } from '@/shared/model/routes'

export function useLogin(
	options?: Omit<UseMutationOptions<AuthResponse, Error, LoginRequest>, 'mutationKey' | 'mutationFn'>
) {
	const toastError = useErrorToast()
	const router = useRouter()

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['login'],
		mutationFn: loginRequest,
		onSuccess: () => {
			toast.success('User logged in successfully')
			router.push(dashboardRoutes.root)
		},
		onError: (error: AxiosError) => toastError(error),
		...options
	})

	return { login: mutateAsync, isLoginPending: isPending }
}
