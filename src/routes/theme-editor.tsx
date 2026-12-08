import { buildMeta } from '@core/services/seo';
import { ThemeEditorPage } from '@features/theme-editor/theme-editor.page';
import type { Route } from './+types/theme-editor';
import { PAGE_SEO } from './seo-data';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['theme-editor'], location.pathname);

export default ThemeEditorPage;
