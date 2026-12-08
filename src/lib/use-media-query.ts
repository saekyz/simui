import { useSyncExternalStore } from 'react';

/** Subscribes to a CSS media query (returns `serverValue` during prerender). */
export function useMediaQuery(query: string, serverValue = true): boolean {
	return useSyncExternalStore(
		(onChange) => {
			const mql = window.matchMedia(query);
			mql.addEventListener('change', onChange);
			return () => mql.removeEventListener('change', onChange);
		},
		() => window.matchMedia(query).matches,
		() => serverValue,
	);
}
