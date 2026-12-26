import Products from '@/components/Products';
import { products } from '@/lib/products';

export const metadata = {
	title: 'Products - HorlaTechs | Tsvaka Desk and more',
	description:
		'Software HorlaTechs builds and runs itself, including Tsvaka Desk: AI customer service and AI lead qualification for growing businesses.',
	openGraph: {
		title: 'Products - HorlaTechs',
		description: 'Software we build, run and stand behind.',
		url: 'https://www.horlatechs.com/products',
		siteName: 'HorlaTechs',
		locale: 'en_US',
		type: 'website',
	},
};

const schema = {
	'@context': 'https://schema.org',
	'@graph': products.map((p) => ({
		'@type': 'SoftwareApplication',
		name: p.name,
		url: p.url,
		description: p.tagline,
		applicationCategory: 'BusinessApplication',
		operatingSystem: 'Web',
		publisher: { '@type': 'Organization', name: 'HorlaTechs', url: 'https://www.horlatechs.com' },
	})),
};

export default function ProductsPage() {
	return (
		<>
			<script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
			<Products />
		</>
	);
}
