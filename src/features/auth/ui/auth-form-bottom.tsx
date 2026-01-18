import Link from 'next/link'

interface AuthFormBottomProps {
	text: string
	link: string
	linkText: string
}

export function AuthFormBottom({ text, link, linkText }: AuthFormBottomProps) {
	return (
		<div className="flex items-center justify-center gap-2 text-center text-sm">
			<p className="text-muted-foreground">{text}</p>
			<Link href={link} className="font-medium text-orange-500 transition-colors hover:text-orange-500/80">
				{linkText}
			</Link>
		</div>
	)
}
