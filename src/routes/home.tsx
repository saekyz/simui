import { buildMeta } from '@core/services/seo';
import {
	SEO_DEFAULT_DESCRIPTION,
	SEO_DEFAULT_KEYWORDS,
	SEO_DEFAULT_TITLE,
	SEO_SITE_ORIGIN,
} from '@core/services/seo.constants';
import { HomePage } from '@features/home/home.page';
import type { Route } from './+types/home';

export const meta: Route.MetaFunction = () =>
	buildMeta(
		{
			title: SEO_DEFAULT_TITLE,
			description: SEO_DEFAULT_DESCRIPTION,
			keywords: SEO_DEFAULT_KEYWORDS,
			canonicalPath: '/',
			structuredData: {
				'@type': 'WebPage',
				'@id': `${SEO_SITE_ORIGIN}/#homepage`,
				url: SEO_SITE_ORIGIN,
				name: SEO_DEFAULT_TITLE,
				description:
					'Free, open-source copy-paste React components for teams building with Radix UI, shadcn/ui and Tailwind CSS.',
				about: [
					{ '@type': 'Thing', name: 'React UI components' },
					{ '@type': 'Thing', name: 'Radix UI' },
					{ '@type': 'Thing', name: 'Tailwind CSS' },
				],
			},
		},
		'/',
	);

export default HomePage;
