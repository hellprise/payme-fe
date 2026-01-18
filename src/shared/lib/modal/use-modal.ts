import { useModalContext } from './modal-context'

export function useModal() {
	const { openModal, closeModal } = useModalContext()
	return { openModal, closeModal }
}
