import { instance } from '../instance'
import type { InitPaymentRequest, InitPaymentResponse, PaymentDetailsResponse, PaymentHistoryResponse } from '../types'

const BASE_URL = '/payments' as const

export const initPayment = async (data: InitPaymentRequest) => {
	return await instance.post<InitPaymentResponse>(`${BASE_URL}/init`, data).then(res => res.data)
}

export const getOnePayment = async (id: string, headers?: Record<string, string>) => {
	return await instance.get<PaymentDetailsResponse>(`${BASE_URL}/${id}`, { headers }).then(res => res.data)
}

export const getAllUserPayments = async () => {
	return await instance.get<PaymentHistoryResponse[]>(BASE_URL).then(res => res.data)
}
