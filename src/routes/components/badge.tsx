import { buildMeta } from '@core/services/seo';
import { BadgePage } from '@features/component-showcase/categories/badge';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/badge';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['badge'], location.pathname);

export default BadgePage;
