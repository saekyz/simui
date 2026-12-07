import { buildMeta } from '@core/services/seo';
import { SwitchPage } from '@features/component-showcase/categories/switch';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/switch';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['switch'], location.pathname);

export default SwitchPage;
