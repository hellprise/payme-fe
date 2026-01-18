import { GetMeResponseSubscription } from '@/shared/api/types'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle
} from '@/shared/ui'

interface ConfirmPlanAlertProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	confirmPlanReplace: () => void
	userSubscription?: GetMeResponseSubscription | undefined
}

export const ConfirmPlanAlert = ({
	open,
	onOpenChange,
	confirmPlanReplace,
	userSubscription
}: ConfirmPlanAlertProps) => {
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Plan replacement</AlertDialogTitle>
					<AlertDialogDescription>
						Your current plan{' '}
						<span className="font-medium text-gray-900">&quot;{userSubscription?.plan.title}&quot;</span> is active
						until{' '}
						<span className="font-medium text-gray-900">
							{new Date(userSubscription?.endDate || '').toLocaleDateString()}
						</span>
						.<br />
						Are you sure you want to replace it? <br />
						You will be charged for the new plan immediately.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction onClick={confirmPlanReplace}>Yes, replace my plan</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	)
}
