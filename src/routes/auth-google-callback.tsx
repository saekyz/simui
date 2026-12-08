import { buildMeta } from '@core/services/seo';
import { GoogleCallbackPage } from '@features/auth/google-callback.page';
import type { Route } from './+types/auth-google-callback';
import { PAGE_SEO } from './seo-data';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(PAGE_SEO['auth/google/callback'], location.pathname);

export default GoogleCallbackPage;
