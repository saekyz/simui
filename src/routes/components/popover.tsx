import { buildMeta } from '@core/services/seo';
import { PopoverPage } from '@features/component-showcase/categories/popover';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/popover';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['popover'], location.pathname);

export default PopoverPage;
