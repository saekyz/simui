import { buildMeta } from '@core/services/seo';
import { useAuthStore } from '@core/services/auth.store';
import { redirect } from 'react-router';
import { PaymentSuccessPage } from '@features/payment/payment-success.page';
import { PAGE_SEO } from './seo-data';
import type { Route } from './+types/payment-success';

export const meta: Route.MetaFunction = ({ location }) => buildMeta(PAGE_SEO['payment/success'], location.pathname);

/** Client-only route guarded by authentication (Angular authGuard). */
export async function clientLoader() {
	useAuthStore.getState().init();
	if (!useAuthStore.getState().isAuthenticated) throw redirect('/');
	return null;
}

export default PaymentSuccessPage;
