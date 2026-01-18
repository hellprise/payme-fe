import { instance } from '../instance'
import { GetMeResponse, UpdateAutoRenewalRequest } from '../types'

const BASE_URL = '/users/@me' as const

export const getMe = async () => {
	return await instance.get<GetMeResponse>(BASE_URL).then(res => res.data)
}

export const updateAutoRenewal = async (data: UpdateAutoRenewalRequest) => {
	return await instance
		.patch<UpdateAutoRenewalRequest, { data: GetMeResponse }>(`${BASE_URL}/auto-renewal`, data)
		.then(res => res.data)
}
