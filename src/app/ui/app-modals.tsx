'use client'

import dynamic from 'next/dynamic'

import { type ModalMap, useModalContext } from '@/shared/lib/modal/modal-context'

const PaymentModal = dynamic(() => import('@/widgets/payment-modal/ui/payment-modal').then(mod => mod.PaymentModal))

export const AppModals = () => {
	const { isOpen, modalKey, modalProps, closeModal } = useModalContext()

	if (!isOpen || !modalKey || !modalProps) return null

	return (
		<>
			{modalKey === 'payment' && (
				<PaymentModal open={isOpen} onClose={closeModal} {...(modalProps as ModalMap['payment'])} />
			)}
		</>
	)
}
