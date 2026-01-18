import { getPlans } from '@/shared/api/requests'

import { FaqSection } from '@/widgets/faq-section'
import { HeroSection } from '@/widgets/hero'
import { PricingSection } from '@/widgets/pricing-section'
import { SiteFooter } from '@/widgets/site-footer'
import { SiteHeader } from '@/widgets/site-header'

export const revalidate = 60 // revalidate data every minute

export const HomePage = async () => {
	// here we make the ssr request to get plans
	const plans = await getPlans()
	return (
		<div className="min-h-screen">
			<SiteHeader />
			<main>
				<div className="w-full bg-linear-to-b from-white via-[#FFF4EC] to-[#FFEBDD]/20">
					<HeroSection />
					<PricingSection plans={plans} />
				</div>
				<FaqSection />
			</main>
			<SiteFooter />
		</div>
	)
}
