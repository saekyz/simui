import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@core/services/auth.store';
import { paymentHttpService } from '@core/services/payment-http.service';
import { CheckIcon, XIcon, ZapIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';

interface PlanFeature {
	label: string;
	included: boolean;
}

const FREE_FEATURES: PlanFeature[] = [
	{ label: 'All copy-paste UI components', included: true },
	{ label: 'Up to 5 saved themes', included: true },
	{ label: 'Last 3 days of theme history', included: true },
	{ label: 'Unlimited saved themes', included: false },
	{ label: 'Full version history', included: false },
	{ label: 'Priority support', included: false },
];

const PRO_FEATURES: PlanFeature[] = [
	{ label: 'Unlimited saved themes', included: true },
	{ label: 'Full version history', included: true },
	{ label: 'All copy-paste UI components', included: true },
	{ label: 'Priority support', included: true },
	{ label: 'Early access to new features', included: true },
	{ label: 'Cancel anytime', included: true },
];
const freeFeatures = FREE_FEATURES;
const proFeatures = PRO_FEATURES;

export function PricingPage() {
	const [isRedirecting, setIsRedirecting] = useState(false);
	const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
	function onSubscribe(): void {
		if (!useAuthStore.getState().isAuthenticated) {
			toast('Sign in required', {
				description: 'Please sign in to subscribe to Pro.',
			});
			return;
		}
		setIsRedirecting(true);
		paymentHttpService
			.createCheckout(billingCycle)
			.then((response) => {
				window.location.href = response.checkoutUrl;
			})
			.catch(() => {
				setIsRedirecting(false);
				toast('Something went wrong', {
					description: 'Could not create checkout session. Please try again.',
				});
			});
	}
	return (
		<div className="flex size-full flex-1">
			<div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 px-4 py-16">
				<div className="flex flex-col items-center gap-3 text-center">
					<Badge className="gap-1" variant="outline">
						<ZapIcon className="size-4 text-yellow-500" /> Pricing
					</Badge>
					<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, transparent pricing</h1>
					<p className="text-muted-foreground max-w-md text-base">
						All React components are free to browse and copy. Upgrade only when you need more theme history and
						cloud-saved theme workflows.
					</p>
				</div>
				<div className="bg-muted flex items-center gap-1 rounded-full p-1 text-sm">
					<Button
						className="rounded-full"
						size="sm"
						variant={billingCycle === 'monthly' ? 'default' : 'ghost'}
						onClick={() => setBillingCycle('monthly')}>
						Monthly
					</Button>
					<Button
						className="rounded-full"
						size="sm"
						variant={billingCycle === 'yearly' ? 'default' : 'ghost'}
						onClick={() => setBillingCycle('yearly')}>
						Yearly{' '}
						<Badge className="ml-1.5 text-xs text-green-600" variant="outline">
							Save 17%
						</Badge>
					</Button>
				</div>
				<div className="grid w-full max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
					<Card className="flex flex-col gap-6 p-6">
						<div className="flex flex-col gap-3">
							<p className="text-sm font-medium tracking-wider uppercase">Free</p>
							<div className="flex items-end gap-1">
								<span className="text-4xl font-bold">$0</span>
								<span className="text-muted-foreground pb-1 text-sm">/ month</span>
							</div>
							<p className="text-muted-foreground text-sm">Everything you need to get started.</p>
						</div>
						<ul className="flex flex-col gap-2">
							{freeFeatures.map((feature) => (
								<li key={feature.label} className="flex items-center gap-2 text-sm">
									{feature.included ? (
										<CheckIcon className="size-4 shrink-0 text-green-500" />
									) : (
										<XIcon className="text-muted-foreground/50 size-4 shrink-0" />
									)}
									<span className={cn(!feature.included && 'text-muted-foreground')}>{feature.label}</span>
								</li>
							))}
						</ul>
						<Button className="mt-auto w-full" variant="outline" asChild>
							<Link to="/theme-editor">Get started free</Link>
						</Button>
					</Card>
					<Card className="flex flex-col gap-6 p-6">
						<div className="flex flex-col gap-3">
							<p className="text-sm font-medium tracking-wider uppercase">Pro</p>
							{billingCycle === 'monthly' ? (
								<>
									<div className="flex items-end gap-1">
										<span className="text-4xl font-bold">$8</span>
										<span className="text-muted-foreground pb-1 text-sm">/ month</span>
									</div>
									<p className="text-muted-foreground text-sm">Billed $8 monthly.</p>
								</>
							) : (
								<>
									<div className="flex items-end gap-1">
										<span className="text-4xl font-bold">$80</span>
										<span className="text-muted-foreground pb-1 text-sm">/ year</span>
									</div>
									<p className="text-muted-foreground text-sm">Billed $80 yearly — save $16.</p>
								</>
							)}
						</div>
						<ul className="flex flex-col gap-2">
							{proFeatures.map((feature) => (
								<li key={feature.label} className="flex items-center gap-2 text-sm">
									<CheckIcon className="size-4 shrink-0 text-green-500" />
									<span>{feature.label}</span>
								</li>
							))}
						</ul>
						<Button className="mt-auto w-full" disabled={isRedirecting} onClick={() => onSubscribe()}>
							{isRedirecting ? (
								<>
									<Spinner className="mr-2 size-4" /> Redirecting to checkout...
								</>
							) : (
								<>Subscribe to Pro</>
							)}
						</Button>
					</Card>
				</div>
				<p className="text-muted-foreground text-center text-sm">
					Payments are securely processed by{' '}
					<a target="_blank" className="underline" href="https://polar.sh" rel="noopener noreferrer">
						Polar.sh
					</a>{' '}
					. Cancel your subscription anytime from your profile.
				</p>
			</div>
		</div>
	);
}
