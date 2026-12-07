import { buildMeta } from '@core/services/seo';
import { BreadcrumbPage } from '@features/component-showcase/categories/breadcrumb';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/breadcrumb';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['breadcrumb'], location.pathname);

export default BreadcrumbPage;
