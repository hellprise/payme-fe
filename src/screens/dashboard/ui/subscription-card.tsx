import { PropsWithChildren, ReactNode } from 'react'

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui'

interface SubscriptionCardProps extends PropsWithChildren {
	icon?: ReactNode
	title?: string
	description?: ReactNode
	action?: ReactNode
}

export const SubscriptionCard = ({ icon, title, description, action, children }: SubscriptionCardProps) => {
	return (
		<Card className="h-fit gap-0 border-0 shadow-xs lg:col-span-1">
			<CardHeader>
				<CardTitle>Subscription</CardTitle>
			</CardHeader>

			<CardContent className="space-y-4">
				<div className="text-center">
					{icon}

					{title && <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>}

					{description && <p className="mb-6 text-sm text-gray-600">{description}</p>}
				</div>
				{children}
				{action}
			</CardContent>
		</Card>
	)
}
