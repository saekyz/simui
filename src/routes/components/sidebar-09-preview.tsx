import { buildMeta } from '@core/services/seo';
import { Sidebar09PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-09-preview.page';
import type { Route } from './+types/sidebar-09-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Dashboard Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 09 dashboard component.',
		},
		location.pathname,
	);

export default Sidebar09PreviewPage;
