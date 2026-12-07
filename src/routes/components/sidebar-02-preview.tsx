import { buildMeta } from '@core/services/seo';
import { Sidebar02PreviewPage } from '@features/component-showcase/categories/sidebar/previews/sidebar-02-preview.page';
import type { Route } from './+types/sidebar-02-preview';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(
		{ title: 'Sidebar Preview - SimUI', description: 'Full-screen preview of the Sidebar 02 component.' },
		location.pathname,
	);

export default Sidebar02PreviewPage;
