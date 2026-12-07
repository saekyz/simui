import { CATEGORY_PATHS, SIDEBAR_PREVIEW_IDS } from './routes/route-paths';

/**
 * Public routes prerendered at build time (SEO parity with the Angular SSG output).
 * `/profile`, `/auth/google/callback` and `/payment/success` are client-only and use the SPA fallback.
 */
export const prerenderPaths = [
	'/',
	'/author',
	'/terms-and-conditions',
	'/privacy-policy',
	'/introduction',
	'/changelog',
	'/theme-editor',
	'/pricing',
	'/components',
	...CATEGORY_PATHS.map((category) => `/components/${category}`),
	...SIDEBAR_PREVIEW_IDS.map((id) => `/components/sidebar/view/${id}`),
];
