import { buildMeta } from '@core/services/seo';
import { RadioPage } from '@features/component-showcase/categories/radio';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/radio';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['radio'], location.pathname);

export default RadioPage;
