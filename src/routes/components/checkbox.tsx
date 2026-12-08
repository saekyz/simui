import { buildMeta } from '@core/services/seo';
import { CheckboxPage } from '@features/component-showcase/categories/checkbox';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/checkbox';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['checkbox'], location.pathname);

export default CheckboxPage;
