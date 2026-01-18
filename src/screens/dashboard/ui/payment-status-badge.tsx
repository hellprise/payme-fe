import { PaymentHistoryResponseStatus } from '@/shared/api/types'
import { Badge } from '@/shared/ui'

interface PaymentStatusBadgeProps {
	status: PaymentHistoryResponseStatus
}

export const PaymentStatusBadge = ({ status }: PaymentStatusBadgeProps) => {
	return (
		{
			[PaymentHistoryResponseStatus.SUCCEEDED]: <Badge variant="success">Success</Badge>,
			[PaymentHistoryResponseStatus.FAILED]: <Badge variant="danger">Failed</Badge>,
			[PaymentHistoryResponseStatus.PENDING]: <Badge variant="warning">Pending</Badge>,
			[PaymentHistoryResponseStatus.CANCELLED]: <Badge variant="neutral">Cancelled</Badge>
		}[status] || (
			<Badge className="capitalize" variant="neutral">
				{status.toLowerCase()}
			</Badge>
		)
	)
}
