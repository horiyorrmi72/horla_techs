/**
 * Products HorlaTechs builds and runs itself (as opposed to client work in projects.js).
 * Copy is taken from each product's own website; keep it in step when they change.
 */
export const products = [
	{
		slug: 'tsvaka-desk',
		name: 'Tsvaka Desk',
		url: 'https://tsvaka-desk.horlatechs.com',
		status: 'Live',
		tagline: 'AI customer service and AI lead qualification for growing businesses.',
		headline: 'Answer every customer. Call every lead. Keep your people for the conversations that need them.',
		description:
			'Tsvaka Desk gives a business two AI agents. One answers customers from the business’s own policies and FAQs; the other calls leads and asks the questions the business chose. Neither guesses: when something needs a person, it goes to the right one, with a short note explaining why.',
		image: '/assets/tsvaka-desk.png',
		size: [2880, 1800],
		tone: 'oklch(0.92 0.025 60)',
		features: [
			{
				title: 'AI customer service',
				body: 'Add one script to your website and it answers from your FAQs, policies and documents, citing the article it used. Refunds, complaints or anything it can’t back up go to the right person by inbox, email or Slack.',
			},
			{
				title: 'AI lead qualifier',
				body: 'Upload a list and a voice agent calls each contact during your business hours, says it’s an AI assistant calling for you, asks your questions, scores the lead and books a meeting on your real calendar.',
			},
			{
				title: 'Your rules, your data',
				body: 'You decide what the agents may say, when they hand off and when they call. Each workspace’s data is isolated from every other in the database itself.',
			},
		],
		industries: ['Real estate', 'Software & SaaS', 'E-commerce', 'Healthcare', 'Professional services'],
		cta: 'Create your workspace',
	},
];
