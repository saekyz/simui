import { buildMeta } from '@core/services/seo';
import { ChangelogPage } from '@features/changelog/changelog.page';
import type { Route } from './+types/changelog';
import { PAGE_SEO } from './seo-data';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['changelog'], location.pathname);

export default ChangelogPage;
