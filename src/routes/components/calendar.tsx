import { buildMeta } from '@core/services/seo';
import { CalendarPage } from '@features/component-showcase/categories/calendar';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/calendar';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['calendar'], location.pathname);

export default CalendarPage;
