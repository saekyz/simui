import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { paymentHttpService, type SubscriptionStatus } from '@core/services/payment-http.service';
import { ExternalLinkIcon, ZapIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';

export function ProfileAccountSettings() {
	const [subscription, setSubscription] = useState<SubscriptionStatus | null>(null);
	const [subscriptionLoading, setSubscriptionLoading] = useState(false);
	useEffect(() => {
		let active = true;
		setSubscriptionLoading(true);
		paymentHttpService
			.getSubscription()
			.then((status) => active && setSubscription(status))
			.catch(() => undefined)
			.finally(() => active && setSubscriptionLoading(false));
		return () => {
			active = false;
		};
	}, []);
	return (
		<div>
			<div className="flex max-w-xl flex-col gap-4 pr-4">
				<Card className="flex flex-col gap-4 rounded-md border p-4 shadow-none">
					<div className="flex items-center justify-between">
						<h2 className="text-base font-semibold">Current plan</h2>
						{subscriptionLoading ? <Spinner className="size-4" /> : null}
					</div>
					{subscriptionLoading ? (
						<p className="text-muted-foreground text-sm">Loading subscription info…</p>
					) : subscription?.isPaid ? (
						<>
							<div className="flex items-center gap-2">
								<Badge className="bg-primary text-primary-foreground gap-1">
									<ZapIcon className="size-4" /> Pro
								</Badge>
								<span className="text-muted-foreground text-sm">{subscription?.status}</span>
							</div>
							<p className="text-muted-foreground text-sm">
								You have access to unlimited themes and full version history.
							</p>
							{subscription?.customerPortalUrl ? (
								<Button className="w-fit gap-2" variant="outline" asChild>
									<a target="_blank" rel="noopener noreferrer" href={subscription.customerPortalUrl}>
										<ExternalLinkIcon className="size-4" /> Manage subscription
									</a>
								</Button>
							) : null}
						</>
					) : (
						<>
							<div className="flex items-center gap-2">
								<Badge variant="outline">Free</Badge>
								<span className="text-muted-foreground text-sm">Limited features</span>
							</div>
							<ul className="text-muted-foreground flex flex-col gap-1 text-sm">
								<li>• Up to 5 saved themes</li>
								<li>• Last 3 days of version history</li>
							</ul>
							<Button className="w-fit gap-2" asChild>
								<Link to="/pricing">
									<ZapIcon className="size-4" /> Upgrade to Pro
								</Link>
							</Button>
						</>
					)}
				</Card>
			</div>
		</div>
	);
}
