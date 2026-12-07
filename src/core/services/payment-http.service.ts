import { environment } from '@/environments/environment';
import { useAuthStore } from './auth.store';
import { http } from './http';

export interface CheckoutResponse {
	checkoutUrl: string;
}

export interface SubscriptionStatus {
	status: string;
	isPaid: boolean;
	customerPortalUrl: string | null;
}

const apiUrl = () => `${environment.apiUrl}/v1/payment`;

export const paymentHttpService = {
	/** Creates a Polar checkout session for the given plan and returns the hosted checkout URL. */
	createCheckout(plan: 'monthly' | 'yearly' = 'monthly'): Promise<CheckoutResponse> {
		return http<CheckoutResponse>(`${apiUrl()}/checkout`, { method: 'POST', body: { plan } });
	},

	/** Returns the current user's subscription status. */
	async getSubscription(): Promise<SubscriptionStatus> {
		if (!useAuthStore.getState().isAuthenticated) {
			return { status: 'None', isPaid: false, customerPortalUrl: null };
		}
		return http<SubscriptionStatus>(`${apiUrl()}/subscription`);
	},
};
