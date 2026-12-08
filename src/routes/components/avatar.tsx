import { buildMeta } from '@core/services/seo';
import { AvatarPage } from '@features/component-showcase/categories/avatar';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/avatar';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['avatar'], location.pathname);

export default AvatarPage;
