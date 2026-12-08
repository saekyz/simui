import { buildMeta } from '@core/services/seo';
import { SliderPage } from '@features/component-showcase/categories/slider';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/slider';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['slider'], location.pathname);

export default SliderPage;
