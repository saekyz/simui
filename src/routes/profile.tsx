import { buildMeta } from '@core/services/seo';
import { useAuthStore } from '@core/services/auth.store';
import { redirect } from 'react-router';
import { ProfileSettingsPage } from '@features/profile/profile-settings.page';
import { PAGE_SEO } from './seo-data';
import type { Route } from './+types/profile';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['profile'], location.pathname);

/** Client-only route guarded by authentication (Angular authGuard). */
export async function clientLoader() {
	useAuthStore.getState().init();
	if (!useAuthStore.getState().isAuthenticated) throw redirect('/');
	return null;
}

export default ProfileSettingsPage;
