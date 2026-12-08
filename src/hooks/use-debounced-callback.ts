import { useEffect, useRef } from 'react';

/** Returns a stable function that calls the latest `callback` after `delay` ms of inactivity. */
export function useDebouncedCallback<A extends unknown[]>(callback: (...args: A) => void, delay: number) {
	const callbackRef = useRef(callback);
	callbackRef.current = callback;
	const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const debouncedRef = useRef<((...args: A) => void) | null>(null);

	useEffect(() => () => clearTimeout(timerRef.current), []);

	if (!debouncedRef.current) {
		debouncedRef.current = (...args: A) => {
			clearTimeout(timerRef.current);
			timerRef.current = setTimeout(() => callbackRef.current(...args), delay);
		};
	}
	return debouncedRef.current;
}
