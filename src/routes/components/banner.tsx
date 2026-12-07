import { buildMeta } from '@core/services/seo';
import { BannerPage } from '@features/component-showcase/categories/banner';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/banner';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['banner'], location.pathname);

export default BannerPage;
