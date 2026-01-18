'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import type { RegisterRequest } from '@/shared/api/types'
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

import { useRegister } from '../model/use-register'

type RegisterFormValues = z.infer<typeof registerSchema>

const registerSchema = z
	.object({
		name: z.string().min(3, { message: 'Name must be at least 3 characters long' }),
		email: z.email({ message: 'Email must be a valid email address' }),
		password: z.string().min(8, { message: 'Password must be at least 8 characters long' }),
		passwordConfirmation: z.string().min(8, { message: 'Password confirmation must be at least 8 characters long' })
	})
	.refine(data => data.password === data.passwordConfirmation, {
		message: 'Passwords must match',
		path: ['passwordConfirmation']
	})

export function RegisterForm() {
	const { register, isRegisterPending } = useRegister()

	const form = useForm<RegisterFormValues>({
		defaultValues: {
			name: '',
			email: '',
			password: '',
			passwordConfirmation: ''
		},
		resolver: zodResolver(registerSchema)
	})

	const onSubmit = async (data: RegisterFormValues) => {
		const request: RegisterRequest = {
			name: data.name,
			email: data.email,
			password: data.password
		}
		await register(request)
		form.reset()
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
				<FormField
					control={form.control}
					name="name"
					disabled={isRegisterPending}
					render={({ field }) => (
						<FormItem>
							<FormLabel>Name</FormLabel>
							<FormControl>
								<Input placeholder="John Doe" autoComplete="name" {...field} />
							</FormControl>
							<FormDescription>This is your public display name that will be used to identify you.</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="email"
					disabled={isRegisterPending}
					render={({ field }) => (
						<FormItem>
							<FormLabel>Email</FormLabel>
							<FormControl>
								<Input placeholder="john.doe@example.com" autoComplete="email" {...field} />
							</FormControl>
							<FormDescription>This is your email address that will be used to identify you.</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="password"
					disabled={isRegisterPending}
					render={({ field }) => (
						<FormItem>
							<FormLabel>Password</FormLabel>
							<FormControl>
								<Input type="password" placeholder="********" autoComplete="new-password" {...field} />
							</FormControl>
							<FormDescription>This is your password that will be used to access your account.</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="passwordConfirmation"
					disabled={isRegisterPending}
					render={({ field }) => (
						<FormItem>
							<FormLabel>Confirm Password</FormLabel>
							<FormControl>
								<Input type="password" placeholder="********" {...field} />
							</FormControl>
							<FormDescription>
								This is your password confirmation that will be used to confirm your password.
								<br />
								<span className="text-muted-foreground text-xs">Please enter it again to avoid typos.</span>
							</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
				<Button
					type="submit"
					variant="default"
					disabled={isRegisterPending}
					loading={isRegisterPending}
					className="w-full"
				>
					Register
				</Button>
			</form>
		</Form>
	)
}
