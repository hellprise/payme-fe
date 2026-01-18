import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/css'

function Skeleton({ className, ...props }: ComponentProps<'div'>) {
	return <div data-slot="skeleton" className={cn('animate-pulse rounded-md bg-orange-100/50', className)} {...props} />
}

export { Skeleton }
