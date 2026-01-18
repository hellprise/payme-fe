import { type ReactNode } from 'react'

interface AuthFormProps {
	title: string
	description: string
	bottom: ReactNode
	form: ReactNode
}

export function AuthForm({ title, description, bottom, form }: AuthFormProps) {
	return (
		<div className="mx-auto flex w-full max-w-md flex-col gap-4">
			<div className="space-y-2 text-center lg:text-left">
				<h1 className="text-3xl font-bold">{title}</h1>
				<p className="text-muted-foreground text-sm">{description}</p>
			</div>

			<div className="my-5">{form}</div>

			{bottom}
		</div>
	)
}
