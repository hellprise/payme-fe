import { Metadata } from 'next'

import { LoginFlow } from '@/features/auth/login-flow'

export const metadata: Metadata = {
	title: 'Login',
	description: 'Login to your account'
}

export default function Page() {
	return <LoginFlow />
}
