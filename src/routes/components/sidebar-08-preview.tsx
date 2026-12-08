import { buildMeta } from '@core/services/seo';
import { Sidebar08PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-08-preview.page';
import type { Route } from './+types/sidebar-08-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Dashboard Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 08 dashboard component.',
		},
		location.pathname,
	);

export default Sidebar08PreviewPage;
