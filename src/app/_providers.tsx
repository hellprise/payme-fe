'use client'

import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import { type ReactNode, useState } from 'react'

import { AppModals } from '@/app/ui/app-modals'

import { queryClient } from '@/shared/api/query-client'
import { ModalProvider } from '@/shared/lib/modal/modal-context'
import { IS_DEV_ENV } from '@/shared/model/environments'

export function Providers({ children }: { children: ReactNode }) {
	const [queryClientInstance] = useState(() => queryClient)

	return (
		<QueryClientProvider client={queryClientInstance}>
			<ModalProvider>
				{children}
				<AppModals />
			</ModalProvider>
			{IS_DEV_ENV && <ReactQueryDevtools buttonPosition="bottom-right" initialIsOpen={false} />}
		</QueryClientProvider>
	)
}
