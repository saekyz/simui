import { buildMeta } from '@core/services/seo';
import { NotificationPage } from '@features/component-showcase/categories/notification';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/notification';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['notification'], location.pathname);

export default NotificationPage;
