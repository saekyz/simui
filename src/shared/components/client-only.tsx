import { useSyncExternalStore, type ReactNode } from 'react';

const subscribe = () => () => {};

/** `false` while prerendering and hydrating, `true` once running in the browser. */
export function useIsClient(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => true,
		() => false,
	);
}

/**
 * Renders its children only in the browser. Used for live demos whose output depends on the
 * current date, randomness or browser APIs, so the prerendered HTML never mismatches on hydration.
 */
export function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
	return useIsClient() ? children : fallback;
}
