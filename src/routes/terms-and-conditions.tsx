import { buildMeta } from '@core/services/seo';
import { TermsAndConditionsPage } from '@features/legal/term-condition.page';
import type { Route } from './+types/terms-and-conditions';
import { PAGE_SEO } from './seo-data';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta(PAGE_SEO['terms-and-conditions'], location.pathname);

export default TermsAndConditionsPage;
