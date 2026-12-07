import { buildMeta } from '@core/services/seo';
import { Sidebar04PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-04-preview.page';
import type { Route } from './+types/sidebar-04-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Workspace Command Center Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 04 workspace command center component.',
		},
		location.pathname,
	);

export default Sidebar04PreviewPage;
