import { buildMeta } from '@core/services/seo';
import { CardPage } from '@features/component-showcase/categories/card';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/card';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['card'], location.pathname);

export default CardPage;
