import { buildMeta } from '@core/services/seo';
import { SidebarPage } from '@features/component-showcase/categories/sidebar';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/sidebar';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['sidebar'], location.pathname);

export default SidebarPage;
