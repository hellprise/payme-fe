import { CreditCard } from 'lucide-react'

import { useMe } from '@/entities/session'

import { SubscriptionCard } from '../../subscription-card'

export const SubscriptionInfoCardPendingPayment = () => {
	const { user } = useMe()

	return (
		<SubscriptionCard
			icon={
				<div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-yellow-100">
					<CreditCard className="size-8 text-yellow-600" />
				</div>
			}
			title="Payment pending"
			description={
				<>
					You have choose plan <strong>{user?.subscription?.plan?.title}</strong>. Please complete the payment to
					activate your subscription.
				</>
			}
		/>
	)
}
