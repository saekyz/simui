import { buildMeta } from '@core/services/seo';
import { EventCalendarPage } from '@features/component-showcase/categories/event-calendar';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/event-calendar';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['event-calendar'], location.pathname);

export default EventCalendarPage;
