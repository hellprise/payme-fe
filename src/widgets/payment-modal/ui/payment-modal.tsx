'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import z from 'zod'

import { InitPaymentRequestBillingPeriod, InitPaymentRequestProvider, type PlanResponse } from '@/shared/api/types'
import { Button, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, Form } from '@/shared/ui'

import { useInitPayment } from '../model/use-init-payment'

import { PaymentMethods } from './payment-methods'

interface PaymentModalProps {
	open: boolean
	onClose: () => void
	plan: PlanResponse
	price: number
	billingPeriod: InitPaymentRequestBillingPeriod
}

const initPaymentSchema = z.object({
	planId: z.string(),
	provider: z.enum(InitPaymentRequestProvider),
	billingPeriod: z.enum(InitPaymentRequestBillingPeriod)
})

export type InitPaymentFormValues = z.infer<typeof initPaymentSchema>

export const PaymentModal = ({ open, onClose, plan, price, billingPeriod }: PaymentModalProps) => {
	const { initPayment, isInitPaymentPending } = useInitPayment()

	const form = useForm<InitPaymentFormValues>({
		resolver: zodResolver(initPaymentSchema),
		defaultValues: {
			planId: plan.id,
			provider: InitPaymentRequestProvider.STRIPE,
			billingPeriod: billingPeriod
		}
	})

	const onSubmit = form.handleSubmit(data => {
		initPayment(data)
	})

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Payment</DialogTitle>
					<DialogDescription>
						Plan &quot;{plan.title}&quot; - {price}&#8364; /{' '}
						{billingPeriod === InitPaymentRequestBillingPeriod.MONTHLY ? 'month' : 'year'}
					</DialogDescription>
				</DialogHeader>
				<Form {...form}>
					<form onSubmit={onSubmit}>
						<PaymentMethods control={form.control} />
						<div className="flex gap-3 pt-4">
							<Button
								className="flex-1"
								disabled={isInitPaymentPending}
								type="button"
								size="lg"
								onClick={onClose}
								variant="outline"
							>
								Close
							</Button>
							<Button
								className="flex-1"
								size="lg"
								disabled={!form.formState.isValid || isInitPaymentPending}
								loading={isInitPaymentPending}
								type="submit"
							>
								Continue
							</Button>
						</div>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	)
}
