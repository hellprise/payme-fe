import { Crown, Zap } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/shared/ui'

import { SubscriptionCard } from '../../subscription-card'

export const SubscriptionInfoCardExpired = () => {
	return (
		<SubscriptionCard
			icon={
				<div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-red-100">
					<Zap className="size-8 text-red-600" />
				</div>
			}
			title="Subscription expired"
			description="Your subscription has expired. Please renew your subscription to continue using our platform"
			action={
				<Button className="w-full" variant="gradient" asChild>
					<Link href="/">
						<Crown className="mr-2 size-4" />
						Renew subscription
					</Link>
				</Button>
			}
		/>
	)
}
