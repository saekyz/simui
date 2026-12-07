import { buildMeta } from '@core/services/seo';
import { IntroductionPage } from '@features/introduction/introduction.page';
import { PAGE_SEO } from './seo-data';
import type { Route } from './+types/introduction';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['introduction'], location.pathname);

export default IntroductionPage;
