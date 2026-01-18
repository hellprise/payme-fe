'use client'

import { useMe } from '@/entities/session'

import { GetMeResponseSubscriptionStatus } from '@/shared/api/types'
import { Skeleton } from '@/shared/ui'

import {
	SubscriptionInfoCardActive,
	SubscriptionInfoCardExpired,
	SubscriptionInfoCardNotFound,
	SubscriptionInfoCardPendingPayment
} from './subscription-info-card-model'

export const SubscriptionInfo = () => {
	const { user, isUserLoading } = useMe()

	if (isUserLoading) return <Skeleton className="h-[350px] rounded-xl lg:col-span-1" />

	if (!user?.subscription) return <SubscriptionInfoCardNotFound />

	const subscriptionStatusToCardMap = {
		[GetMeResponseSubscriptionStatus.PENDING_PAYMENT]: SubscriptionInfoCardPendingPayment,
		[GetMeResponseSubscriptionStatus.EXPIRED]: SubscriptionInfoCardExpired,
		[GetMeResponseSubscriptionStatus.ACTIVE]: SubscriptionInfoCardActive
	}

	const Card = subscriptionStatusToCardMap[user.subscription.status]

	return <Card />
}
