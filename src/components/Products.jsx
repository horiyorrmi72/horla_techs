import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { products } from '@/lib/products';
import { BrowserFrame } from './work/Device';
import { Container, CtaLink, Reveal, SectionHeading } from './site/primitives';
import { cn } from '@/lib/utils';

/** One product, shown large: screenshot on a coloured mat, story and features beside it. */
export function ProductFeature({ product, compact = false }) {
	const { slug, name, url, status, tagline, headline, description, image, size, tone, features, industries, cta } =
		product;

	return (
		<article id={slug} className='scroll-mt-28'>
			<div className='grid gap-10 md:grid-cols-12 md:gap-14'>
				<div className='md:col-span-5'>
					<Reveal>
						<p className='eyebrow flex items-center gap-3'>
							<span className='h-px w-8 bg-signal' aria-hidden />
							{name}
							<span className='inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-2.5 py-0.5 normal-case tracking-normal'>
								<span className='size-1.5 rounded-full bg-emerald-500' aria-hidden />
								{status}
							</span>
						</p>
					</Reveal>
					<Reveal delay={0.06}>
						<h3 className='display mt-6 text-3xl leading-[1.1] md:text-[2.5rem]'>{headline}</h3>
					</Reveal>
					<Reveal delay={0.12}>
						<p className='mt-6 text-lg leading-relaxed text-ink-soft'>{description}</p>
					</Reveal>
					<Reveal delay={0.18} className='mt-10 flex flex-wrap gap-3'>
						<CtaLink href={url} target='_blank' rel='noopener noreferrer'>
							Visit {name}
						</CtaLink>
						{compact && (
							<CtaLink href={`/products#${slug}`} variant='outline'>
								Learn more
							</CtaLink>
						)}
					</Reveal>
				</div>

				<Reveal delay={0.1} className='md:col-span-7'>
					<a
						href={url}
						target='_blank'
						rel='noopener noreferrer'
						aria-label={`Open ${name} in a new tab`}
						className='group relative isolate flex overflow-hidden rounded-2xl p-6 md:p-10'
						style={{ backgroundColor: tone }}
					>
						<span
							aria-hidden
							className='absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_0%_0%,rgb(255_255_255/0.55),transparent_60%)]'
						/>
						<BrowserFrame
							src={image}
							size={size}
							alt={`${name}: ${tagline}`}
							label={url.replace('https://', '')}
							sizes='(max-width: 768px) 100vw, 55vw'
							className='w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5'
						/>
					</a>
				</Reveal>
			</div>

			{!compact && (
				<>
					<div className='mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3'>
						{features.map((f, i) => (
							<Reveal key={f.title} delay={i * 0.06} className='bg-paper p-8 md:p-10'>
								<span className='block h-px w-10 bg-signal' aria-hidden />
								<h4 className='display mt-8 text-2xl'>{f.title}</h4>
								<p className='mt-3 leading-relaxed text-ink-soft'>{f.body}</p>
							</Reveal>
						))}
					</div>

					<Reveal className='mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm'>
						<span className='eyebrow'>Set up for</span>
						<ul className='flex flex-wrap gap-2'>
							{industries.map((ind) => (
								<li key={ind} className='flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-1.5'>
									<Check className='size-3.5 text-signal' aria-hidden />
									{ind}
								</li>
							))}
						</ul>
						<a
							href={url}
							target='_blank'
							rel='noopener noreferrer'
							className='link-underline ml-auto inline-flex items-center gap-1 font-medium'
						>
							{cta} <ArrowUpRight className='size-4' />
						</a>
					</Reveal>
				</>
			)}
		</article>
	);
}

/** Home-page section: our own products. */
export function ProductsTeaser() {
	return (
		<section className='border-t border-line py-24 md:py-36'>
			<Container>
				<div className='flex flex-wrap items-end justify-between gap-8'>
					<SectionHeading
						eyebrow='Our products'
						title={
							<>
								We build for clients, and for <em className='text-signal'>ourselves.</em>
							</>
						}
						intro='Alongside client work, we make and run our own software. Same team, same standards, used by real businesses every day.'
					/>
					<Reveal>
						<CtaLink href='/products' variant='outline'>
							All products
						</CtaLink>
					</Reveal>
				</div>

				<div className={cn('mt-16 space-y-24')}>
					{products.map((p) => (
						<ProductFeature key={p.slug} product={p} compact />
					))}
				</div>
			</Container>
		</section>
	);
}

/** Full /products page body. */
export default function Products() {
	return (
		<>
			<section className='relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48'>
				<div
					aria-hidden
					className='hairline-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_80%_10%,black_10%,transparent_60%)]'
				/>
				<Container className='relative grid gap-10 md:grid-cols-12 md:items-end'>
					<div className='md:col-span-8'>
						<Reveal>
							<p className='eyebrow'>Products</p>
						</Reveal>
						<Reveal delay={0.08}>
							<h1 className='display mt-6 text-5xl leading-[1] md:text-[5.25rem]'>
								Software we build, run and <em className='text-signal'>stand behind.</em>
							</h1>
						</Reveal>
					</div>
					<Reveal delay={0.16} className='md:col-span-4'>
						<p className='text-lg leading-relaxed text-ink-soft'>
							These are our own products. We use what we learn running them every
							day to build better software for our clients.
						</p>
					</Reveal>
				</Container>
			</section>

			<section className='pb-24 md:pb-32'>
				<Container className='space-y-32'>
					{products.map((p) => (
						<div key={p.slug} className='border-t border-line pt-16 md:pt-24'>
							<ProductFeature product={p} />
						</div>
					))}
				</Container>
			</section>

			<section className='pb-24 md:pb-36'>
				<Container>
					<Reveal className='mx-auto max-w-3xl text-center'>
						<p className='eyebrow'>Have a product idea?</p>
						<p className='display mt-6 text-4xl leading-tight md:text-6xl'>
							We can build yours <em className='text-signal'>the same way.</em>
						</p>
						<div className='mt-10 flex justify-center'>
							<Link
								href='/contact'
								className='group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-signal'
							>
								Tell us about it <ArrowUpRight className='size-4' />
							</Link>
						</div>
					</Reveal>
				</Container>
			</section>
		</>
	);
}
