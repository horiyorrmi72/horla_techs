import { contact, faq, process, services } from '@/lib/site';
import { projects } from '@/lib/projects';
import { products } from '@/lib/products';

/**
 * /llms.txt — a plain-Markdown summary of the site for AI assistants and LLM crawlers
 * (format: https://llmstxt.org). Built from the same data as the pages, so it stays in
 * sync when services, projects or FAQ answers change. Generated once at build time.
 */
export const dynamic = 'force-static';

const SITE = 'https://horlatechs.com';

function build() {
	const lines = [];
	const add = (...l) => lines.push(...l);

	add(
		'# HorlaTechs',
		'',
		'> HorlaTechs is a software studio in Lagos, Nigeria (a brand under HorlaTechs Digital Solutions). We design, build and launch custom software, websites, web apps, mobile apps for iOS and Android, CRM systems and AI integrations for businesses, founders and non-profits in Nigeria and around the world.',
		'',
		'- Location: Lagos, Nigeria (GMT+1). We work remotely with clients worldwide.',
		'- Pricing: project-based. Contact us for a quote; there are no fixed public prices.',
		'- Every launch includes one month of free support and maintenance.',
		`- Contact: ${contact.phone} (phone and WhatsApp), or the form at ${SITE}/contact`,
		'',
		'## Pages',
		'',
		`- [Home](${SITE}/): Overview of the studio, services, selected work, process, testimonials and FAQ.`,
		`- [Services](${SITE}/services): What we build and what each service includes.`,
		`- [Work / Portfolio](${SITE}/portfolio): Case studies with the client, what we built and the results.`,
		`- [Products](${SITE}/products): Software HorlaTechs builds and runs itself.`,
		`- [About](${SITE}/about): Mission, vision, team, tools and how we work.`,
		`- [Contact](${SITE}/contact): Start a project. A real person replies, usually within one business day.`,
		'',
		'## Services',
		'',
	);

	for (const s of services) {
		add(`- [${s.title}](${SITE}/services#${s.id}): ${s.desc} Includes: ${s.points.join('; ')}.`);
	}

	add('', '## Our products', '');
	for (const p of products) {
		add(
			`- [${p.name}](${p.url}): ${p.tagline} ${p.description} Features: ${p.features.map((f) => `${f.title}: ${f.body}`).join(' ')} Set up for: ${p.industries.join(', ')}.`,
		);
	}

	add('', '## How we work', '');
	process.forEach((step, i) => add(`${i + 1}. ${step.title}: ${step.desc}`));

	add('', '## Selected work', '');
	for (const p of projects) {
		const result = p.outcome ? ` Result: ${p.outcome.value} ${p.outcome.label}.` : '';
		add(
			`- [${p.client}: ${p.title}](${SITE}/portfolio#${p.slug}) (${p.year}; ${p.services.join(', ')}): ${p.description}${result}`,
		);
	}

	add('', '## FAQ', '');
	for (const item of faq) {
		add(`### ${item.q}`, '', item.a, '');
	}

	add('## Optional', '');
	for (const s of contact.socials) {
		add(`- [${s.label}](${s.href})`);
	}
	add(`- [WhatsApp](${contact.whatsapp})`, `- [Sitemap](${SITE}/sitemap.xml)`, '');

	return lines.join('\n');
}

export function GET() {
	return new Response(build(), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, s-maxage=86400',
		},
	});
}
