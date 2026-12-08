import { buildMeta } from '@core/services/seo';
import { DialogPage } from '@features/component-showcase/categories/dialog';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/dialog';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['dialog'], location.pathname);

export default DialogPage;
