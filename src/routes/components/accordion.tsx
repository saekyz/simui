import { buildMeta } from '@core/services/seo';
import { AccordionPage } from '@features/component-showcase/categories/accordion';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/accordion';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['accordion'], location.pathname);

export default AccordionPage;
