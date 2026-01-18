import { authRoutes } from '@/shared/model/routes'

import { AuthForm } from './ui/auth-form'
import { AuthFormBottom } from './ui/auth-form-bottom'
import { AuthWrapper } from './ui/auth-wrapper'
import { LoginForm } from './ui/login-form'

export function LoginFlow() {
	return (
		<AuthWrapper
			form={
				<AuthForm
					title="Login"
					description="Login to your account"
					bottom={<AuthFormBottom text="Don't have an account?" link={authRoutes.register} linkText="Register" />}
					form={<LoginForm />}
				/>
			}
		/>
	)
}
