import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';
import Link from 'next/link';
import { Container, Reveal, SectionHeading } from './site/primitives';
import { faq } from '@/lib/site';

export function FAQ({ index = '06' }) {
	const faqItems = faq;
	const faqSchema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqItems.map((item) => ({
			'@type': 'Question',
			name: item.q,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.a,
			},
		})),
	};

	return (
		<section className='border-t border-line py-24 md:py-36'>
			<Container className='grid gap-14 md:grid-cols-12'>
				<div className='md:col-span-4'>
					<div className='md:sticky md:top-32'>
						<SectionHeading index={index} eyebrow='FAQ' title='Questions, answered.' />
						<Reveal delay={0.2}>
							<p className='mt-6 text-ink-soft'>
								Can’t find what you need?{' '}
								<Link href='/contact' className='text-ink underline decoration-signal underline-offset-4'>
									Ask us directly
								</Link>
								.
							</p>
						</Reveal>
					</div>
				</div>

				<Accordion type='single' collapsible className='border-t border-line md:col-span-8'>
					{faqItems.map((item, i) => (
						<AccordionItem key={i} value={`item-${i}`} className='border-line'>
							<AccordionTrigger className='group items-baseline gap-6 py-7 text-left text-lg font-medium hover:no-underline md:text-xl'>
								<span className='transition-colors group-data-[state=open]:text-signal'>{item.q}</span>
							</AccordionTrigger>
							<AccordionContent className='pb-8 pr-10 text-base leading-relaxed text-ink-soft'>
								{item.a}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>

				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
				/>
			</Container>
		</section>
	);
}
