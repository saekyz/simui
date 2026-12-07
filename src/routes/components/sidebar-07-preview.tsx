import { buildMeta } from '@core/services/seo';
import { Sidebar07PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-07-preview.page';
import type { Route } from './+types/sidebar-07-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Smart Favorites Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 07 smart favorites component.',
		},
		location.pathname,
	);

export default Sidebar07PreviewPage;
