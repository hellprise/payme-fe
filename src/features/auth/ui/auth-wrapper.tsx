import Image from 'next/image'

import { type ReactNode } from 'react'

export const AuthWrapper = ({ form }: { form: ReactNode }) => {
	return (
		<div className="flex min-h-screen">
			<section className="relative h-full min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-[#fff4ec] via-[#ffeb0d] to-[#ffdab3] max-lg:hidden lg:flex lg:w-1/2">
				<div className="absolute inset-0 bg-linear-to-br from-[#fff4ec]/90 via-[#ffeb0d]/90 to-[#ffdab3]/90 blur-3xl" />

				<div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 lg:p-12">
					<span className="flex size-[100px] animate-(--animation-logo) items-center justify-center">
						<Image src="/logo.svg" alt="Logo" width={100} height={100} />
					</span>
				</div>
			</section>
			<section className="flex h-full min-h-screen w-full items-center justify-center bg-white max-lg:p-3 lg:w-1/2 lg:p-8">
				{form}
			</section>
		</div>
	)
}
