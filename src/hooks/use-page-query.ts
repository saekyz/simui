import type { MouseEvent } from 'react';
import { useSearchParams } from 'react-router';

/**
 * Reads a numeric page from the URL query string and builds links that update it
 * client-side while preserving the other query params.
 */
export function usePageQuery(param = 'page') {
	const [searchParams, setSearchParams] = useSearchParams();
	const raw = searchParams.get(param);
	const parsed = raw === null ? undefined : Number(raw);
	const page = parsed === undefined ? undefined : Number.isNaN(parsed) ? 1 : parsed;

	function pageLink(target: number) {
		const next = new URLSearchParams(searchParams);
		next.set(param, String(target));
		return {
			href: `?${next.toString()}`,
			onClick: (event: MouseEvent<HTMLAnchorElement>) => {
				if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
				event.preventDefault();
				setSearchParams(next, { preventScrollReset: true });
			},
		};
	}

	function setPage(target: number) {
		const next = new URLSearchParams(searchParams);
		next.set(param, String(target));
		setSearchParams(next, { preventScrollReset: true });
	}

	return { page, pageLink, setPage };
}
