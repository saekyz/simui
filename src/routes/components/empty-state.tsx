import { buildMeta } from '@core/services/seo';
import { EmptyStatePage } from '@features/component-showcase/categories/empty-state';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/empty-state';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['empty-state'], location.pathname);

export default EmptyStatePage;
