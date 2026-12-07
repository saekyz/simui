import { buildMeta } from '@core/services/seo';
import { SelectPage } from '@features/component-showcase/categories/select';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/select';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['select'], location.pathname);

export default SelectPage;
