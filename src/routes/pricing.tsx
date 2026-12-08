import { buildMeta } from '@core/services/seo';
import { PricingPage } from '@features/pricing/pricing.page';
import type { Route } from './+types/pricing';
import { PAGE_SEO } from './seo-data';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['pricing'], location.pathname);

export default PricingPage;
