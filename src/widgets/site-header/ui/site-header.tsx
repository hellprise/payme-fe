'use client'

import Image from 'next/image'
import Link from 'next/link'

import { authRoutes, dashboardRoutes } from '@/shared/model/routes'
import { Button } from '@/shared/ui'

import { useAuth } from '@/entities/session'

export const SiteHeader = () => {
	const { isAuthorized } = useAuth()
	return (
		<header className="flex w-full items-center justify-between px-6 py-4">
			<div className="mx-auto flex w-full max-w-7xl items-center justify-between">
				<Link className="flex items-center gap-x-2" href="/">
					<Image src="/logo.svg" alt="Payme" width={50} height={50} />
					<span className="text-xl font-semibold text-gray-800">Pay.me</span>
				</Link>

				<div className="flex items-center gap-x-4">
					{isAuthorized ? (
						<Button size="sm" asChild>
							<Link href={dashboardRoutes.root}>Personal account</Link>
						</Button>
					) : (
						<>
							<Button size="sm" variant="ghost" asChild>
								<Link href={authRoutes.login}>Sign in</Link>
							</Button>
							<Button size="sm" asChild>
								<Link href={authRoutes.register}>Sign up</Link>
							</Button>
						</>
					)}
				</div>
			</div>
		</header>
	)
}
