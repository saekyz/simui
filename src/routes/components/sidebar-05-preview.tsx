import { buildMeta } from '@core/services/seo';
import { Sidebar05PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-05-preview.page';
import type { Route } from './+types/sidebar-05-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{
			title: 'Project Pulse Sidebar Preview - SimUI',
			description: 'Full-screen preview of the Sidebar 05 project pulse component.',
		},
		location.pathname,
	);

export default Sidebar05PreviewPage;
