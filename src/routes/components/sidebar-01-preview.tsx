import { buildMeta } from '@core/services/seo';
import { Sidebar01PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-01-preview.page';
import type { Route } from './+types/sidebar-01-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{ title: 'Sidebar Preview - SimUI', description: 'Full-screen preview of the Sidebar 01 component.' },
		location.pathname,
	);

export default Sidebar01PreviewPage;
