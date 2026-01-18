'use client'

import { useRouter } from 'next/navigation'

import { useState } from 'react'

import { useAuth, useMe } from '@/entities/session'

import { GetMeResponseSubscriptionStatus, InitPaymentRequestBillingPeriod, type PlanResponse } from '@/shared/api/types'
import { cn } from '@/shared/lib/css'
import { formatDate, getDaysUntil } from '@/shared/lib/date'
import { useModal } from '@/shared/lib/modal/use-modal'
import { authRoutes } from '@/shared/model/routes'
import { Switch } from '@/shared/ui'

import { ConfirmPlanAlert } from './confirm-plan-alert'
import { PricingCard } from './pricing-card'

interface PricingSectionProps {
	plans: PlanResponse[]
}

export const PricingSection = ({ plans }: PricingSectionProps) => {
	const router = useRouter()
	const { openModal } = useModal()
	const { isAuthorized } = useAuth()
	const { user, isUserLoading } = useMe()

	const [isYearly, setIsYearly] = useState(false)
	const [pendingPlan, setPendingPlan] = useState<PlanResponse | null>(null)
	const [isConfirmReplaceOpen, setIsConfirmReplaceOpen] = useState(false)

	const hasActiveSubscription =
		isAuthorized &&
		!isUserLoading &&
		user?.subscription &&
		user.subscription.status === GetMeResponseSubscriptionStatus.ACTIVE

	const isSamePlan = (planId: string) => user?.subscription?.plan.id === planId

	const handleGetStarted = (plan: PlanResponse) => {
		if (!isAuthorized) {
			return router.push(authRoutes.login)
		}

		if (hasActiveSubscription && !isSamePlan(plan.id)) {
			setPendingPlan(plan)
			setIsConfirmReplaceOpen(true)
			return
		}

		openModal('payment', {
			plan,
			price: isYearly ? plan.yearlyPrice : plan.monthlyPrice,
			billingPeriod: isYearly ? InitPaymentRequestBillingPeriod.YEARLY : InitPaymentRequestBillingPeriod.MONTHLY
		})
	}

	const confirmPlanResponse = () => {
		if (!pendingPlan) return

		openModal('payment', {
			plan: pendingPlan,
			price: isYearly ? pendingPlan.yearlyPrice : pendingPlan.monthlyPrice,
			billingPeriod: isYearly ? InitPaymentRequestBillingPeriod.YEARLY : InitPaymentRequestBillingPeriod.MONTHLY
		})
		setIsConfirmReplaceOpen(false)
	}

	return (
		<section className="px-6 pb-20">
			<div className="mx-auto max-w-7xl">
				<div className="mb-12 flex justify-center">
					<div className="flex flex-col items-center gap-4">
						<div className="flex items-center gap-3 px-4 py-2">
							<span
								className={cn('text-sm font-medium transition-colors', isYearly ? 'text-gray-500' : 'text-gray-900')}
							>
								Monthly
							</span>
							<Switch checked={isYearly} onCheckedChange={setIsYearly} />
							<span
								className={cn('text-sm font-medium transition-colors', isYearly ? 'text-gray-900' : 'text-gray-500')}
							>
								Yearly
							</span>
						</div>

						{isYearly && (
							<p className="rounded-full bg-orange-500 px-3 py-1.5 text-sm font-medium text-white">Save 20%</p>
						)}

						<div className={cn('grid grid-cols-1 gap-8 lg:grid-cols-3', !isYearly && 'mt-12')}>
							{plans.map(plan => {
								const isCurrentPlan = isSamePlan(plan.id)

								let buttonText = 'Get started'
								let isCurrentPlanActive = false

								if (hasActiveSubscription && isCurrentPlan) {
									const daysUntilExpiration = getDaysUntil(user.subscription!.endDate!)
									if (daysUntilExpiration <= 7) {
										buttonText = 'Renew subscription'
									} else {
										buttonText = `Current plan (ends ${formatDate(user.subscription!.endDate!, { day: 'numeric', month: 'short' })})`
										isCurrentPlanActive = true
									}
								} else if (hasActiveSubscription && !isCurrentPlan) {
									buttonText = 'Change plan'
								}

								return (
									<PricingCard
										key={plan.id}
										plan={plan}
										isYearly={isYearly}
										disabled={isCurrentPlanActive}
										onGetStarted={() => {
											if (isCurrentPlanActive) return
											handleGetStarted(plan)
										}}
										buttonText={buttonText}
									/>
								)
							})}
						</div>
					</div>
				</div>
			</div>

			<ConfirmPlanAlert
				open={isConfirmReplaceOpen}
				userSubscription={user?.subscription}
				onOpenChange={setIsConfirmReplaceOpen}
				confirmPlanReplace={confirmPlanResponse}
			/>
		</section>
	)
}
