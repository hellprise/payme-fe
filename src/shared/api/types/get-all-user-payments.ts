export type PaymentHistoryResponseProvider =
	(typeof PaymentHistoryResponseProvider)[keyof typeof PaymentHistoryResponseProvider]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PaymentHistoryResponseProvider = {
	STRIPE: 'STRIPE',
	LIQPAY: 'LIQPAY',
	CRYPTOPAY: 'CRYPTOPAY'
} as const

export type PaymentHistoryResponseStatus =
	(typeof PaymentHistoryResponseStatus)[keyof typeof PaymentHistoryResponseStatus]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PaymentHistoryResponseStatus = {
	PENDING: 'PENDING',
	SUCCEEDED: 'SUCCEEDED',
	FAILED: 'FAILED',
	CANCELLED: 'CANCELLED'
} as const

export type PaymentHistoryResponse = {
	id: string
	createdAt: string
	plan: string
	amount: number
	provider: PaymentHistoryResponseProvider
	status: PaymentHistoryResponseStatus
}
