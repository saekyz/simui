import { buildMeta } from '@core/services/seo';
import { ColorPickerPage } from '@features/component-showcase/categories/color-picker';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/color-picker';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['color-picker'], location.pathname);

export default ColorPickerPage;
