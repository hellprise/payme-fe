'use client'

import { Avatar, AvatarFallback, AvatarImage, Skeleton } from '@/shared/ui'

import { useMe } from '@/entities/session'

export const DashboardHeader = () => {
	const { user, isUserLoading } = useMe()
	return (
		<header className="flex items-center justify-between">
			<div>
				<h1 className="text-3xl font-bold text-gray-900 max-md:text-center">Personal account</h1>
				<p className="mt-1 text-gray-600 max-md:text-center">Manage your account and subscription</p>
			</div>

			{isUserLoading ? (
				<div className="flex items-center gap-3">
					<Skeleton className="size-10 rounded-full" />
					<div className="space-y-2">
						<Skeleton className="h-4 w-[130px]" />
						<Skeleton className="h-4 w-[150px]" />
					</div>
				</div>
			) : (
				<div className="flex items-center gap-3">
					<Avatar className="size-10">
						<AvatarImage src="https://github.com/shadcn.png" />
						<AvatarFallback>CN</AvatarFallback>
					</Avatar>

					<div>
						<p className="font-medium text-gray-900">{user?.name}</p>
						<p className="text-sm text-gray-600">{user?.email}</p>
					</div>
				</div>
			)}
		</header>
	)
}
