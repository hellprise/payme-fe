import { Check, Grid2x2, Grid3x3, LayoutGrid } from 'lucide-react'

import { ReactNode } from 'react'

import { PlanResponse } from '@/shared/api/types'
import { cn } from '@/shared/lib/css'
import { Button, Card } from '@/shared/ui'

const icons: Record<string, ReactNode> = {
	basic: <LayoutGrid />,
	professional: <Grid2x2 />,
	enterprise: <Grid3x3 />
}

const calculateYearlyDiscount = (monthlyPrice: number, yearlyPrice: number) => {
	const pricePerMonthInYear = yearlyPrice / 12
	const discount = ((monthlyPrice - pricePerMonthInYear) / monthlyPrice) * 100
	return Math.round(discount)
}

export const PricingCard = ({
	plan,
	isYearly,
	onGetStarted,
	buttonText,
	disabled
}: {
	plan: PlanResponse
	isYearly: boolean
	onGetStarted: () => void
	buttonText: string
	disabled?: boolean
}) => {
	const displayPrice = isYearly ? Math.round(plan.yearlyPrice / 12) : plan.monthlyPrice

	return (
		<Card
			key={plan.id}
			className={cn(
				'relative rounded-3xl border-0 bg-white/95 p-8 shadow-lg backdrop-blur-sm',
				plan.isFeatured && 'transform shadow-xl ring-2 ring-orange-500 ring-offset-2'
			)}
		>
			<div className="mb-3">
				<div className="mb-4 flex size-12 items-center justify-center rounded-2xl border-2 border-orange-600 bg-orange-500 text-3xl text-white shadow-md [&_svg]:size-7">
					{icons[plan.title.toLowerCase()]}
				</div>

				<h3 className="mb-2 text-center text-2xl font-bold text-gray-900">{plan.title}</h3>

				<p className="mb-6 text-center text-sm text-gray-600">{plan.description}</p>

				<div className={cn('mb-6', isYearly && 'mb-2')}>
					<div className="flex items-baseline gap-1">
						<span className="font-bold text-gray-900 max-md:text-2xl md:text-4xl">{displayPrice}&#8364;</span>
						<span className="text-gray-500">/mo</span>
					</div>

					{isYearly ? (
						<p className="mt-1 text-sm text-gray-500">
							{plan.yearlyPrice}&#8364; <span>/yr</span>
						</p>
					) : (
						<p className="mt-1 text-sm text-gray-500">Stop and cancel your subscription at any time.</p>
					)}

					{isYearly && (
						<div>
							<p className="mt-1 text-xs text-gray-500">
								Save {calculateYearlyDiscount(plan.monthlyPrice, plan.yearlyPrice)}% of the yearly price
							</p>
						</div>
					)}
				</div>

				<Button size="lg" className="w-full" onClick={onGetStarted} disabled={disabled}>
					{buttonText}
				</Button>
			</div>

			<div className="space-y-4">
				<h4 className="mb-4 font-semibold text-gray-900">What&apos;s included:</h4>

				<ul className="space-y-2">
					{plan.features.map(feature => (
						<li className="flex items-start gap-x-3" key={feature}>
							<div className="flex size-5 items-center justify-center rounded-full bg-orange-500">
								<Check className="size-3 text-white" />
							</div>
							<span className="text-sm text-gray-700">{feature}</span>
						</li>
					))}
				</ul>
			</div>
		</Card>
	)
}
