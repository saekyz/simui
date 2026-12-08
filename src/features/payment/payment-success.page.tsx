import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { UserRole } from '@core/models/user-role';
import { useAuthStore } from '@core/services/auth.store';
import { CheckCircleIcon, ZapIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';

const MAX_POLL_ATTEMPTS = 10;

const POLL_INTERVAL_MS = 2000;

export function PaymentSuccessPage() {
	const navigate = useNavigate();
	const [isRefreshing, setIsRefreshing] = useState(true);
	const redirectScheduled = useRef(false);

	useEffect(() => {
		let active = true;
		let redirectTimer: ReturnType<typeof setTimeout> | undefined;
		const finish = () => {
			if (!active) return;
			setIsRefreshing(false);
			if (redirectScheduled.current) return;
			redirectScheduled.current = true;
			redirectTimer = setTimeout(() => void navigate('/theme-editor'), 3000);
		};

		// Poll the refresh endpoint until the server reflects the new PaidUser role.
		// The payment webhook may arrive a few seconds after the redirect.
		const poll = async () => {
			for (let attempt = 1; attempt <= MAX_POLL_ATTEMPTS && active; attempt++) {
				try {
					const response = await useAuthStore.getState().refreshSession();
					const isPaid = response.user.role === UserRole.PaidUser || response.user.role === UserRole.Admin;
					if (isPaid) break;
				} catch {
					break; // Refresh failed: still show the success UI.
				}
				if (attempt < MAX_POLL_ATTEMPTS) await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
			}
			finish();
		};
		void poll();
		return () => {
			active = false;
			if (redirectTimer) clearTimeout(redirectTimer);
		};
	}, [navigate]);
	return (
		<div className="flex size-full flex-1">
			<div className="mx-auto flex w-full max-w-md flex-col items-center justify-center gap-6 px-4 py-20 text-center">
				{isRefreshing ? (
					<>
						<Spinner className="size-10" />
						<p className="text-muted-foreground text-sm">Activating your Pro subscription…</p>
					</>
				) : (
					<>
						<div className="flex size-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
							<CheckCircleIcon className="size-12 text-green-600 dark:text-green-400" />
						</div>
						<div className="flex flex-col gap-2">
							<h1 className="text-2xl font-bold">You're now a Pro member!</h1>
							<p className="text-muted-foreground text-sm">
								Thank you for subscribing. Your account has been upgraded — enjoy unlimited themes and full version
								history.
							</p>
						</div>
						<div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
							<Button className="gap-2" asChild>
								<Link to="/theme-editor">
									<ZapIcon className="size-4" /> Start creating themes
								</Link>
							</Button>
							<Button variant="outline" asChild>
								<Link to="/profile">View profile</Link>
							</Button>
						</div>
					</>
				)}
			</div>
		</div>
	);
}
