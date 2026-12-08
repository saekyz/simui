import { useAuthStore } from '@core/services/auth.store';
import { buildMeta } from '@core/services/seo';
import { ProfileSettingsPage } from '@features/profile/profile-settings.page';
import { redirect } from 'react-router';
import type { Route } from './+types/profile';
import { PAGE_SEO } from './seo-data';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['profile'], location.pathname);

/** Client-only route guarded by authentication (Angular authGuard). */
export async function clientLoader() {
	useAuthStore.getState().init();
	if (!useAuthStore.getState().isAuthenticated) throw redirect('/');
	return null;
}

export default ProfileSettingsPage;
