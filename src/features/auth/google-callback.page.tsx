import { useAuthStore } from '@core/services/auth.store';
import { HttpError } from '@core/services/http';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

export function GoogleCallbackPage() {
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	// Authorization codes are single-use: guard against the StrictMode double effect.
	const handled = useRef(false);

	useEffect(() => {
		if (handled.current) return;
		handled.current = true;

		const code = searchParams.get('code');
		if (searchParams.get('error')) {
			setErrorMessage('Authentication was cancelled or failed. Please try again.');
			return;
		}
		if (!code) {
			setErrorMessage('No authorization code received. Please try again.');
			return;
		}
		useAuthStore
			.getState()
			.handleGoogleCallback(code)
			.then(() => navigate('/'))
			.catch((err: unknown) => {
				console.error('Google authentication error:', err);
				const body = err instanceof HttpError ? (err.body as { message?: string } | undefined) : undefined;
				setErrorMessage(body?.message || 'Failed to complete sign-in. Please try again.');
			});
	}, [searchParams, navigate]);

	return (
		<div className="flex min-h-screen flex-col items-center justify-center gap-4">
			<div className="flex items-center gap-3">
				<div className="border-primary size-8 animate-spin rounded-full border-4 border-t-transparent" />
				<p className="text-muted-foreground text-lg">Signing you in...</p>
			</div>
			{errorMessage && (
				<div className="text-destructive mt-4 rounded-lg border border-red-300 bg-red-50 p-4">
					<p className="font-semibold">Sign-in failed</p>
					<p className="text-sm">{errorMessage}</p>
					<button
						type="button"
						className="text-primary hover:text-primary/80 mt-2 text-sm underline"
						onClick={() => void navigate('/')}>
						Return to home
					</button>
				</div>
			)}
		</div>
	);
}
