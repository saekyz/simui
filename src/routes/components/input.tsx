import { buildMeta } from '@core/services/seo';
import { InputPage } from '@features/component-showcase/categories/input';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/input';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['input'], location.pathname);

export default InputPage;
