import { buildMeta } from '@core/services/seo';
import { FileUploadPage } from '@features/component-showcase/categories/file-upload';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/file-upload';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['file-upload'], location.pathname);

export default FileUploadPage;
