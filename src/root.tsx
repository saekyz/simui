import { Toaster } from '@/components/ui/sonner';
import { analytics } from '@core/services/analytics.service';
import { useAppearanceStore } from '@core/services/appearance.store';
import { useAuthStore } from '@core/services/auth.store';
import { useRegistryVersionSync } from '@core/services/registry-version.store';
import { resolveTitle } from '@core/services/seo';
import { Header } from '@core/shell/header';
import { useEffect, type ReactNode } from 'react';
import {
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useLocation,
	type MetaDescriptor,
} from 'react-router';
import type { Route } from './+types/root';
import './styles/app.css';

/** Applies the persisted appearance before first paint (same as the Angular index.html script). */
const APPEARANCE_SCRIPT = `
if (localStorage.getItem('simui-appearance') === 'dark') {
	document.documentElement.classList.add('dark');
} else {
	document.documentElement.classList.remove('dark');
	localStorage.setItem('simui-appearance', 'light');
}`;

export const links: Route.LinksFunction = () => [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }];

export function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta
					name="google-signin-client_id"
					content="1083856135766-b4ddv3g9389s7m154f4da9vt0iqe4bcp.apps.googleusercontent.com"
				/>
				<script dangerouslySetInnerHTML={{ __html: APPEARANCE_SCRIPT }} />
				<Meta />
				<Links />
			</head>
			<body className="bg-background text-foreground">
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

function rateMetric(metric: string, value: number): 'good' | 'needs-improvement' | 'poor' {
	const thresholds: Record<string, [number, number]> = { LCP: [2500, 4000], FID: [100, 300], CLS: [0.1, 0.25] };
	const [good, poor] = thresholds[metric] ?? [0, 0];
	if (value <= good) return 'good';
	if (value <= poor) return 'needs-improvement';
	return 'poor';
}

function observeEntry(type: string, callback: (entry: PerformanceEntry) => void): void {
	try {
		const observer = new PerformanceObserver((list) => {
			const last = list.getEntries().at(-1);
			if (last) callback(last);
		});
		observer.observe({ type, buffered: true });
	} catch {
		// Not every browser supports every entry type.
	}
}

function observeWebVitals(): void {
	if (typeof PerformanceObserver === 'undefined') return;
	observeEntry('largest-contentful-paint', (entry) => {
		analytics.trackWebVital('LCP', Math.round(entry.startTime), rateMetric('LCP', entry.startTime));
	});
	observeEntry('layout-shift', (entry) => {
		const cls = entry as PerformanceEntry & { value: number; hadRecentInput: boolean };
		if (!cls.hadRecentInput) {
			analytics.trackWebVital('CLS', Number.parseFloat(cls.value.toFixed(4)), rateMetric('CLS', cls.value));
		}
	});
	observeEntry('first-input', (entry) => {
		const fid = entry as PerformanceEntry & { processingStart: number };
		const delay = fid.processingStart - fid.startTime;
		analytics.trackWebVital('FID', Math.round(delay), rateMetric('FID', delay));
	});
}

export default function App() {
	const location = useLocation();
	useRegistryVersionSync();

	useEffect(() => {
		analytics.init();
		document.documentElement.dataset.hydrated = 'true';
		useAppearanceStore.getState().hydrate();
		useAuthStore.getState().init();
		observeWebVitals();
		const onError = (event: ErrorEvent) => analytics.captureException(event.error ?? event.message);
		const onRejection = (event: PromiseRejectionEvent) => analytics.captureException(event.reason);
		window.addEventListener('error', onError);
		window.addEventListener('unhandledrejection', onRejection);
		return () => {
			window.removeEventListener('error', onError);
			window.removeEventListener('unhandledrejection', onRejection);
		};
	}, []);

	// Page views (title is set by the route meta after navigation commits).
	useEffect(() => {
		const id = requestAnimationFrame(() =>
			analytics.trackPageView(location.pathname + location.search, document.title),
		);
		return () => cancelAnimationFrame(id);
	}, [location.pathname, location.search]);

	return (
		<div className="relative flex min-h-svh flex-col overflow-clip px-2 [--header-height:4rem]">
			<Toaster />
			<div className="sticky top-0 z-50">
				<Header />
			</div>
			<Outlet />
		</div>
	);
}

export const meta: Route.MetaFunction = (): MetaDescriptor[] => [{ title: resolveTitle({}) }];

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = 'Oops!';
	let details = 'An unexpected error occurred.';
	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? '404' : 'Error';
		details = error.status === 404 ? 'The requested page could not be found.' : error.statusText || details;
	} else if (error instanceof Error) {
		analytics.captureException(error);
		details = import.meta.env.DEV ? error.message : details;
	}
	return (
		<main className="container mx-auto p-4 pt-16">
			<h1 className="text-2xl font-semibold">{message}</h1>
			<p className="text-muted-foreground mt-2">{details}</p>
		</main>
	);
}

export function HydrateFallback() {
	return null;
}
