'use client'

import { CreditCard } from 'lucide-react'

import { useMe } from '@/entities/session'

import { formatDate } from '@/shared/lib/date'
import { Button } from '@/shared/ui'

import { useUpdateAutoRenewal } from '../../../model/use-update-auto-renewal'
import { SubscriptionCard } from '../../subscription-card'
import { SubscriptionStatusBadge } from '../../subscription-status-badge'

export const SubscriptionInfoCardActive = () => {
	const { user, refreshUser } = useMe()
	const { updateAutoRenewal, isUpdateAutoRenewalPending } = useUpdateAutoRenewal()

	const handleAutoRenewalUpdate = () => {
		updateAutoRenewal(
			{ isAutoRenewal: !user?.isAutoRenewal },
			{
				onSuccess: () => refreshUser()
			}
		)
	}

	if (!user || !user.subscription) return null

	return (
		<SubscriptionCard
			action={
				<Button
					className="w-full"
					variant={user.isAutoRenewal ? 'default' : 'outline'}
					disabled={isUpdateAutoRenewalPending}
					loading={isUpdateAutoRenewalPending}
					onClick={handleAutoRenewalUpdate}
				>
					{user.isAutoRenewal ? 'Disable' : 'Enable'} auto-renewal
				</Button>
			}
		>
			<div className="flex items-center justify-between">
				<span className="text-gray-600">Plan:</span>
				<span className="font-semibold">{user.subscription.plan.title}</span>
			</div>

			<div className="flex items-center justify-between">
				<span className="text-gray-600">Status:</span>
				<SubscriptionStatusBadge status={user.subscription.status} />
			</div>

			{user.subscription.endDate && (
				<div className="flex items-center justify-between">
					<span className="text-gray-600">Next payment:</span>
					<span className="font-semibold capitalize">{formatDate(user.subscription.endDate)}</span>
				</div>
			)}

			<div className="border-t pt-4">
				<div className="flex items-center gap-2">
					<CreditCard className="size-4 text-gray-500" />
					<span className="text-sm font-medium">Auto-renewal</span>
				</div>

				<p className="mt-2 text-xs text-gray-500">
					{user.isAutoRenewal
						? 'Payments will be automatically renewed'
						: 'You will receive notifications about the need to pay'}
				</p>
			</div>
		</SubscriptionCard>
	)
}
