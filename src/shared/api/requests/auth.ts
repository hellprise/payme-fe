import { saveToken } from '@/shared/lib/cookie'

import { api } from '../instance'
import type { AuthResponse, LoginRequest, RegisterRequest } from '../types'

const BASE_URL = '/auth' as const

export const registerRequest = async (data: RegisterRequest) => {
	return await api.post<AuthResponse>(`${BASE_URL}/register`, data).then(res => {
		if (res.data.accessToken) saveToken(res.data.accessToken)

		return res.data
	})
}

export const loginRequest = async (data: LoginRequest) => {
	return await api.post<AuthResponse>(`${BASE_URL}/login`, data).then(res => {
		if (res.data.accessToken) saveToken(res.data.accessToken)

		return res.data
	})
}

export const refresh = async () => {
	return await api.post<AuthResponse>(`${BASE_URL}/refresh`).then(res => {
		if (res.data.accessToken) saveToken(res.data.accessToken)

		return res.data
	})
}
