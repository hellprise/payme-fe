import { GetMeResponseSubscriptionStatus } from '@/shared/api/types'
import { Badge } from '@/shared/ui'

interface SubscriptionStatusBadgeProps {
	status: GetMeResponseSubscriptionStatus
}

export const SubscriptionStatusBadge = ({ status }: SubscriptionStatusBadgeProps) => {
	return (
		{
			[GetMeResponseSubscriptionStatus.ACTIVE]: <Badge variant="success">Active</Badge>,
			[GetMeResponseSubscriptionStatus.EXPIRED]: <Badge variant="danger">Expired</Badge>,
			[GetMeResponseSubscriptionStatus.PENDING_PAYMENT]: <Badge variant="warning">Pending payment</Badge>
		}[status] || (
			<Badge className="capitalize" variant="neutral">
				{status.toLowerCase()}
			</Badge>
		)
	)
}
