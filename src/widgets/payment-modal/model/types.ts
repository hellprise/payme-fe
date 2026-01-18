import { LucideIcon } from 'lucide-react'

import { InitPaymentRequestProvider } from '@/shared/api/types'

export interface IPaymentMethod {
	id: InitPaymentRequestProvider
	name: string
	description: string
	icon: LucideIcon
	bgColor: string
	textColor: string
}
