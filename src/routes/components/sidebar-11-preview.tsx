import { buildMeta } from '@core/services/seo';
import { Sidebar11PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-11-preview.page';
import type { Route } from './+types/sidebar-11-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Dashboard Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 11 dashboard component.',
		},
		location.pathname,
	);

export default Sidebar11PreviewPage;
