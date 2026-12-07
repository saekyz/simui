import { buildMeta } from '@core/services/seo';
import { PaginationPage } from '@features/component-showcase/categories/pagination';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/pagination';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['pagination'], location.pathname);

export default PaginationPage;
