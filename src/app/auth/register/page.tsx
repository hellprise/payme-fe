import { Metadata } from 'next'

import { RegisterFlow } from '@/features/auth/register-flow'

export const metadata: Metadata = {
	title: 'Register',
	description: 'Register a new user'
}

export default function Register() {
	return <RegisterFlow />
}
