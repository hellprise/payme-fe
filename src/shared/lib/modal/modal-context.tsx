'use client'

import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'

import { type InitPaymentRequestBillingPeriod, type PlanResponse } from '@/shared/api/types'

export type ModalMap = {
	payment: {
		plan: PlanResponse
		price: number
		billingPeriod: InitPaymentRequestBillingPeriod
	}
}

export type ModalKey = keyof ModalMap

interface ModalContextType {
	isOpen: boolean
	modalKey: ModalKey | null
	modalProps: ModalMap[ModalKey] | null
	openModal: <K extends ModalKey>(key: K, props: ModalMap[K]) => void
	closeModal: () => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export function ModalProvider({ children }: { children: ReactNode }) {
	const [isOpen, setIsOpen] = useState(false)
	const [modalKey, setModalKey] = useState<ModalKey | null>(null)
	const [modalProps, setModalProps] = useState<ModalMap[ModalKey] | null>(null)

	const openModal = useCallback(<K extends ModalKey>(key: K, props: ModalMap[K]) => {
		setModalKey(key)
		setModalProps(props)
		setIsOpen(true)
	}, [])

	const closeModal = useCallback(() => {
		setIsOpen(false)
		setModalKey(null)
		setModalProps(null)
	}, [])

	const value = useMemo(
		() => ({
			isOpen,
			modalKey,
			modalProps,
			openModal,
			closeModal
		}),
		[isOpen, modalKey, modalProps, openModal, closeModal]
	)

	return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
}

export function useModalContext() {
	const context = useContext(ModalContext)
	if (context === undefined) {
		throw new Error('useModalContext must be used within a ModalProvider')
	}
	return context
}
