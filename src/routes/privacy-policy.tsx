import { buildMeta } from '@core/services/seo';
import { PrivacyPolicyPage } from '@features/legal/privacy-policy.page';
import type { Route } from './+types/privacy-policy';
import { PAGE_SEO } from './seo-data';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['privacy-policy'], location.pathname);

export default PrivacyPolicyPage;
