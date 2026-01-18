import { Bitcoin, Globe2 } from 'lucide-react'

import { InitPaymentRequestProvider } from '@/shared/api/types'

import { IPaymentMethod } from './types'

export const PAYMENT_METHODS: IPaymentMethod[] = [
	{
		id: InitPaymentRequestProvider.STRIPE,
		name: 'International cards',
		description: 'Visa, Mastercard, American Express and more',
		icon: Globe2,
		bgColor: 'bg-purple-50',
		textColor: 'text-purple-600'
	},
	// {
	// 	id: InitPaymentRequestProvider.LIQPAY,
	// 	name: 'LiqPay',
	// 	description: 'This service allows you to accept payments quickly and safely.',
	// 	icon: Globe2,
	// 	bgColor: 'bg-liqpay',
	// 	textColor: 'text-liqpay'
	// },
	{
		id: InitPaymentRequestProvider.CRYPTOPAY,
		name: 'Cryptocurrency',
		description: 'Bitcoin, Ethereum, Litecoin, USDT and more',
		icon: Bitcoin,
		bgColor: 'bg-amber-50',
		textColor: 'text-amber-600'
	}
]
