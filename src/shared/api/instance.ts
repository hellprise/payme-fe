import axios, { CreateAxiosDefaults } from 'axios'

import { getAccessToken, removeToken } from '../lib/cookie'

import { errorCatch } from './error-catch'
import { refresh } from './requests/auth'

const defaultOptions: CreateAxiosDefaults = {
	baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000',
	headers: {
		'Content-Type': 'application/json'
	},
	withCredentials: true
}

// INFO: api - for requests that don't need to be retried
export const api = axios.create(defaultOptions)
// INFO: instance - for requests that need to be retried
export const instance = axios.create(defaultOptions)

instance.interceptors.request.use(config => {
	const accessToken = getAccessToken()

	if (config.headers && accessToken && !config.headers.Authorization) {
		config.headers.Authorization = `Bearer ${accessToken}`
	}

	return config
})

instance.interceptors.response.use(
	response => response,
	async error => {
		const originalRequest = error.config

		if (!error.response) {
			throw error
		}

		if (
			typeof window !== 'undefined' &&
			error.response.status === 401 &&
			!originalRequest._isRetry &&
			(errorCatch(error) === 'jwt expired' || errorCatch(error) === 'jwt must be provided')
		) {
			originalRequest._isRetry = true

			try {
				await refresh()

				return instance.request(originalRequest)
			} catch (error) {
				if (errorCatch(error) === 'jwt expired' || errorCatch(error) === 'Did not receive refresh token') removeToken()
				throw error
			}
		}

		throw error
	}
)
