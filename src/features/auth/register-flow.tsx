import { authRoutes } from '@/shared/model/routes'

import { AuthForm } from './ui/auth-form'
import { AuthFormBottom } from './ui/auth-form-bottom'
import { AuthWrapper } from './ui/auth-wrapper'
import { RegisterForm } from './ui/register-form'

export function RegisterFlow() {
	return (
		<AuthWrapper
			form={
				<AuthForm
					title="Register"
					description="Register a new user"
					bottom={<AuthFormBottom text="Already have an account?" link={authRoutes.login} linkText="Login" />}
					form={<RegisterForm />}
				/>
			}
		/>
	)
}
