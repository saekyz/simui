import { buildMeta } from '@core/services/seo';
import { IntroductionPage } from '@features/introduction/introduction.page';
import type { Route } from './+types/introduction';
import { PAGE_SEO } from './seo-data';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['introduction'], location.pathname);

export default IntroductionPage;
