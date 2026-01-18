import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/shared/ui'

import { FAQ_DATA } from './model/faq-data'

export const FaqSection = () => {
	return (
		<section className="linear-to-b from-white via-[#FFF4EC] to-[#FFEBDD]/20 py-20">
			<div className="container mx-auto px-4">
				<h2 className="mb-12 text-center text-3xl font-bold">Frequently Asked Questions</h2>
				<div className="mx-auto max-w-3xl space-y-6">
					{FAQ_DATA.map(item => (
						<Accordion className="rounded-xl bg-white/10 px-4 shadow-sm" type="single" collapsible key={item.id}>
							<AccordionItem value={`item-${item.id}`}>
								<AccordionTrigger>{item.question}</AccordionTrigger>
								<AccordionContent>{item.answer}</AccordionContent>
							</AccordionItem>
						</Accordion>
					))}
				</div>
			</div>
		</section>
	)
}
