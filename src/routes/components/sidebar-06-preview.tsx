import { buildMeta } from '@core/services/seo';
import { Sidebar06PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-06-preview.page';
import type { Route } from './+types/sidebar-06-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Smart Favorites Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 06 smart favorites component.',
		},
		location.pathname,
	);

export default Sidebar06PreviewPage;
