import { buildMeta } from '@core/services/seo';
import { Sidebar12PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-12-preview.page';
import type { Route } from './+types/sidebar-12-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Dashboard Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 12 dashboard component.',
		},
		location.pathname,
	);

export default Sidebar12PreviewPage;
