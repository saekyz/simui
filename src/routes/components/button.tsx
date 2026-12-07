import { buildMeta } from '@core/services/seo';
import { ButtonPage } from '@features/component-showcase/categories/button';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/button';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['button'], location.pathname);

export default ButtonPage;
