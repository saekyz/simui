import { buildMeta } from '@core/services/seo';
import { Sidebar03PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-03-preview.page';
import type { Route } from './+types/sidebar-03-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{ title: 'Sidebar Preview - SimUI', description: 'Full-screen preview of the Sidebar 03 component.' },
		location.pathname,
	);

export default Sidebar03PreviewPage;
