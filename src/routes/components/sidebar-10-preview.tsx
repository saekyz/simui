import { buildMeta } from '@core/services/seo';
import { Sidebar10PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-10-preview.page';
import type { Route } from './+types/sidebar-10-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Dashboard Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 10 dashboard component.',
		},
		location.pathname,
	);

export default Sidebar10PreviewPage;
