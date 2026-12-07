import { buildMeta } from '@core/services/seo';
import { Link } from 'react-router';
import type { Route } from './+types/not-found';

export const meta: Route.MetaFunction = ({ location }) =>
	buildMeta({ title: 'Page not found', robots: 'noindex, follow' }, location.pathname);

export default function NotFound() {
	return (
		<main className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center gap-3 py-24 text-center">
			<h1 className="text-4xl font-bold">404</h1>
			<p className="text-muted-foreground">The page you are looking for does not exist.</p>
			<Link to="/" className="underline underline-offset-4">
				Back to home
			</Link>
		</main>
	);
}
