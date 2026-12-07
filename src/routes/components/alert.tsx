import { buildMeta } from '@core/services/seo';
import { AlertPage } from '@features/component-showcase/categories/alert';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/alert';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['alert'], location.pathname);

export default AlertPage;
