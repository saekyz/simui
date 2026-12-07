import { buildMeta } from '@core/services/seo';
import { DropdownPage } from '@features/component-showcase/categories/dropdown';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/dropdown';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['dropdown'], location.pathname);

export default DropdownPage;
