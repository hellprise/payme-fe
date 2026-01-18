import { DashboardHeader } from './dashboard-header'
import { PaymentHistory } from './payment-history'
import { SubscriptionInfo } from './subscription-info'

export const DashboardPage = () => {
	return (
		<div className="min-h-screen bg-gray-50 px-4 py-8">
			<div className="mx-auto max-w-6xl space-y-8">
				<DashboardHeader />

				<div className="grid gap-4 max-lg:grid-cols-1 lg:grid-cols-3">
					<SubscriptionInfo />
					<PaymentHistory />
				</div>
			</div>
		</div>
	)
}
