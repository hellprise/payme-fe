import { Crown, Zap } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/shared/ui'

import { SubscriptionCard } from '../../subscription-card'

export const SubscriptionInfoCardNotFound = () => {
	return (
		<SubscriptionCard
			icon={
				<div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-gray-100">
					<Zap className="size-8 text-gray-400" />
				</div>
			}
			title="You don't have a subscription"
			description="Subscribe to get access to all features and services of our platform."
			action={
				<Button className="w-full" variant="gradient" asChild>
					<Link href="/">
						<Crown className="mr-2 size-4" />
						Choose plan
					</Link>
				</Button>
			}
		/>
	)
}
