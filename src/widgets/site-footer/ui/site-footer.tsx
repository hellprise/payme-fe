import Image from 'next/image'
import Link from 'next/link'

export const SiteFooter = () => {
	return (
		<footer className="border-border border-t bg-gray-900 py-12">
			<div className="container mx-auto px-6">
				<div className="flex flex-col items-center justify-between gap-6 md:flex-row">
					<Link className="flex items-center gap-x-2" href="/">
						<Image src="/logo.svg" alt="Payme" width={40} height={40} />
						<span className="text-xl font-semibold text-white">Pay.me</span>
					</Link>

					<p className="text-sm font-medium text-white">© {new Date().getFullYear()} Pay.me</p>
				</div>
			</div>
		</footer>
	)
}
