export const HeroSection = () => {
	return (
		<section className="w-full px-6 py-16">
			<div className="mx-auto max-w-4xl">
				<div className="mb-8 flex items-center justify-center">
					<div className="flex items-center gap-x-2 rounded-full border px-4 py-1 text-sm font-medium tracking-wide text-gray-600">
						<div className="size-2 animate-bounce rounded-full bg-orange-500" />
						<span>Plans</span>
					</div>
				</div>

				<h1 className="mb-6 text-center leading-[1.15] font-bold text-gray-900 max-md:text-5xl md:text-6xl">
					Flexible pricing plans
					<br />
					for any task
				</h1>

				<p className="mx-auto mb-12 max-w-2xl text-center text-gray-600 max-md:text-base md:text-xl">
					Choose the plan that best fits your needs and budget.
				</p>
			</div>
		</section>
	)
}
