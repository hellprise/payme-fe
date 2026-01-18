'use client'

import { CreditCard, Download } from 'lucide-react'

import { PaymentHistoryResponseProvider } from '@/shared/api/types'
import { formatDate } from '@/shared/lib/date'
import { Button, Card, CardContent, CardHeader, CardTitle, Skeleton } from '@/shared/ui'

import { useAllUserPayments, useExportPayments } from '../model'

import { PaymentStatusBadge } from './payment-status-badge'

const providerNames: Record<PaymentHistoryResponseProvider, string> = {
	STRIPE: 'Stripe',
	CRYPTOPAY: 'CryptoPay',
	LIQPAY: 'LiqPay'
}

export const PaymentHistory = () => {
	const { payments, isPaymentsLoading } = useAllUserPayments()

	const { handlePaymentsExport } = useExportPayments(payments)

	if (isPaymentsLoading) return <Skeleton className="h-[350px] rounded-xl lg:col-span-2" />

	return (
		<Card className="border-0 shadow-xs lg:col-span-2">
			<CardHeader>
				<div className="flex items-center justify-between">
					<CardTitle className="text-lg font-semibold">Payment history</CardTitle>

					{payments?.length !== 0 && (
						<Button
							className="rounded-lg border-2 border-gray-300 font-medium hover:bg-gray-50"
							variant="outline"
							size="sm"
							onClick={handlePaymentsExport}
						>
							<Download className="mr-2 size-4" />
							Export
						</Button>
					)}
				</div>
			</CardHeader>
			<CardContent>
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead>
							<tr className="border-b border-gray-200">
								<th className="px-2 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
								<th className="px-2 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
								<th className="px-2 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
								<th className="px-2 py-3 text-left text-sm font-semibold text-gray-700">Provider</th>
								<th className="px-2 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
							</tr>
						</thead>
						<tbody>
							{payments?.map(payment => (
								<tr key={payment.id} className="border-b border-gray-100 transition-colors hover:bg-gray-50">
									<td className="px-2 py-3 text-sm text-gray-700">{payment.id}</td>
									<td className="px-2 py-3 text-sm text-gray-700">{formatDate(payment.createdAt)}</td>
									<td className="px-2 py-3 text-sm text-gray-700">{payment.amount}&#8364;</td>
									<td className="px-2 py-3 text-sm text-gray-700">{providerNames[payment.provider]}</td>
									<td className="px-2 py-3 text-sm text-gray-700">
										<PaymentStatusBadge status={payment.status} />
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				{payments?.length === 0 && (
					<div className="py-12 text-center">
						<CreditCard className="mx-auto mb-4 size-12 text-gray-300" />
						<h3 className="mb-2 text-lg font-semibold text-gray-900">No payments found</h3>
						<p className="text-sm text-gray-700">You haven&#39;t made any payments yet.</p>
					</div>
				)}
			</CardContent>
		</Card>
	)
}
