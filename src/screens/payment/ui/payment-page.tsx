import { CheckCircle2 } from 'lucide-react'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getOnePayment } from '@/shared/api/requests'
import { PaymentDetailsResponseBillingPeriod } from '@/shared/api/types'
import { EnumToken } from '@/shared/lib/cookie'
import { dashboardRoutes } from '@/shared/model/routes'
import { Button, Card, CardContent } from '@/shared/ui'

export const PaymentPage = async ({ id }: { id: string }) => {
	const cookieStore = await cookies()
	const accessToken = cookieStore.get(EnumToken.ACCESS_TOKEN)?.value
	const payment = await getOnePayment(id, {
		Authorization: `Bearer ${accessToken}`
	}).catch(() => notFound())

	const { subscription, billingPeriod, id: paymentId } = payment
	const { plan } = subscription

	const price = billingPeriod === PaymentDetailsResponseBillingPeriod.MONTHLY ? plan.monthlyPrice : plan.yearlyPrice

	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-50">
			<div className="w-full max-w-md">
				<Card className="border-none text-center shadow-lg">
					<CardContent className="p-8">
						<div className="mb-6">
							<div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100">
								<CheckCircle2 className="size-8 text-green-600" />
							</div>
							<h1 className="mb-2 text-2xl font-bold text-gray-900">Payment successful</h1>
							<p className="text-gray-600">Thank you for your payment! Your subscription has been activated.</p>
						</div>

						<div className="rounded-lg bg-gray-50 p-4 text-left">
							<h3 className="font-semibold">Order details:</h3>
							<div className="mb-6 space-y-1 text-sm text-gray-600">
								<div className="flex justify-between gap-1">
									<span className="font-semibold">Payment ID:</span>
									<span className="font-mono text-xs">{paymentId}</span>
								</div>
								<div className="flex justify-between gap-1">
									<span className="font-semibold">Plan:</span>
									<span className="font-medium">{plan.title}</span>
								</div>
								<div className="flex justify-between gap-1">
									<span className="font-semibold">Price:</span>
									<span className="font-medium">{price}&#8364;</span>
								</div>
								<div className="flex justify-between gap-1">
									<span className="font-semibold">Billing period:</span>
									<span className="font-medium capitalize">{billingPeriod.toLowerCase()}</span>
								</div>
							</div>

							<Button size="lg" className="w-full" asChild>
								<Link href={dashboardRoutes.root}>Go to dashboard</Link>
							</Button>

							<p className="text-muted-foreground mt-6 text-center text-xs">
								If you have not received it within 24 hours or you have any questions, please contact support.
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
