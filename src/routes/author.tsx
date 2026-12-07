import { buildMeta } from '@core/services/seo';
import { AuthorPage } from '@features/author';
import { PAGE_SEO } from './seo-data';
import type { Route } from './+types/author';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['author'], location.pathname);

export default AuthorPage;
