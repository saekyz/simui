import type { Config } from '@react-router/dev/config';
import { prerenderPaths } from './src/prerender-paths';

export default {
	appDirectory: 'src',
	ssr: false,
	// Public routes are prerendered for SEO. Authenticated/client-only routes
	// (/profile, /auth/google/callback, /payment/success) use the SPA fallback.
	prerender: prerenderPaths,
} satisfies Config;
