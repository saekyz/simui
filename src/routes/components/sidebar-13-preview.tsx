import { buildMeta } from '@core/services/seo';
import { Sidebar13PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-13-preview.page';
import type { Route } from './+types/sidebar-13-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Dashboard Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 13 dashboard component.',
		},
		location.pathname,
	);

export default Sidebar13PreviewPage;
