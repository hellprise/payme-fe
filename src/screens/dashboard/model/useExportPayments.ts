import * as xlsx from 'xlsx'

import { PaymentHistoryResponse, PaymentHistoryResponseProvider } from '@/shared/api/types'
import { formatDate } from '@/shared/lib/date'

const providerNames: Record<PaymentHistoryResponseProvider, string> = {
	STRIPE: 'Stripe',
	CRYPTOPAY: 'CryptoPay',
	LIQPAY: 'LiqPay'
}

export const useExportPayments = (payments: PaymentHistoryResponse[] | undefined) => {
	const handlePaymentsExport = () => {
		if (!payments) return

		const data = payments.map(payment => ({
			ID: payment.id,
			Date: formatDate(payment.createdAt),
			Amount: `${payment.amount} EUR`,
			Provider: providerNames[payment.provider],
			Status: payment.status
		}))

		const worksheet = xlsx.utils.json_to_sheet(data)

		worksheet['!cols'] = [{ wch: 25 }, { wch: 12 }, { wch: 6 }, { wch: 12 }, { wch: 12 }]

		const workbook = xlsx.utils.book_new()
		xlsx.utils.book_append_sheet(workbook, worksheet, 'Payments history')

		const buffer = xlsx.write(workbook, { type: 'array', bookType: 'xlsx' })

		const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })

		const link = document.createElement('a')

		link.href = URL.createObjectURL(blob)
		link.setAttribute('download', 'payment-history.xlsx')
		document.body.appendChild(link)
		link.click()
		document.body.removeChild(link)
	}

	return { handlePaymentsExport }
}
