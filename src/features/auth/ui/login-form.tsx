'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import {
	Button,
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
	Input
} from '@/shared/ui'

import { useLogin } from '../model/use-login'

type LoginFormValues = z.infer<typeof loginSchema>

const loginSchema = z.object({
	email: z.email({ message: 'Email must be a valid email address' }),
	password: z.string().min(8, { message: 'Password must be at least 8 characters long' })
})

export function LoginForm() {
	const { login, isLoginPending } = useLogin()

	const form = useForm<LoginFormValues>({
		defaultValues: {
			email: '',
			password: ''
		},
		resolver: zodResolver(loginSchema)
	})

	const onSubmit = async (data: LoginFormValues) => {
		const request: LoginFormValues = {
			email: data.email,
			password: data.password
		}
		await login(request)
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
				<FormField
					control={form.control}
					name="email"
					disabled={isLoginPending}
					render={({ field }) => (
						<FormItem>
							<FormLabel>Email</FormLabel>
							<FormControl>
								<Input placeholder="john.doe@example.com" autoComplete="email" {...field} />
							</FormControl>
							<FormDescription>This is your email address that will be used to access your account.</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="password"
					disabled={isLoginPending}
					render={({ field }) => (
						<FormItem>
							<FormLabel>Password</FormLabel>
							<FormControl>
								<Input type="password" placeholder="********" autoComplete="current-password" {...field} />
							</FormControl>
							<FormDescription>This is your password that will be used to access your account.</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
				<Button type="submit" variant="default" className="w-full" disabled={isLoginPending} loading={isLoginPending}>
					Login
				</Button>
			</form>
		</Form>
	)
}
