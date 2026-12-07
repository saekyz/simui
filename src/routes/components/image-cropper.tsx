import { buildMeta } from '@core/services/seo';
import { ImageCropperPage } from '@features/component-showcase/categories/image-cropper';
import { CATEGORY_SEO } from '../seo-data';
import type { Route } from './+types/image-cropper';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(CATEGORY_SEO['image-cropper'], location.pathname);

export default ImageCropperPage;
