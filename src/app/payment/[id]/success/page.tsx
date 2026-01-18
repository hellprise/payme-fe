import { PaymentPage } from '@/screens/payment/ui/payment-page'

interface PaymentPageProps {
	params: Promise<{ id: string }>
}

export const metadata = {
	title: 'Payment success',
	description: 'Payment success'
}

export default async function PaymentSuccessPage({ params }: PaymentPageProps) {
	const { id } = await params

	return <PaymentPage id={id} />
}
