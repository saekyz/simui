import { buildMeta } from '@core/services/seo';
import { AttachmentPage } from '@features/component-showcase/categories/attachment';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/attachment';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['attachment'], location.pathname);

export default AttachmentPage;
