import { buildMeta } from '@core/services/seo';
import { TabsPage } from '@features/component-showcase/categories/tabs';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/tabs';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['tabs'], location.pathname);

export default TabsPage;
