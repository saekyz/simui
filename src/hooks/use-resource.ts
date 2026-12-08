import { useEffect, useState } from 'react';

export type ResourceStatus = 'idle' | 'loading' | 'resolved' | 'error';

/**
 * Loads async data whenever `key` changes (Angular `resource()` equivalent).
 * Stale responses from a previous key are ignored.
 */
export function useResource<T, K>(key: K, loader: (key: K) => Promise<T>, defaultValue: T) {
	const [state, setState] = useState<{ status: ResourceStatus; value: T; error?: unknown }>({
		status: 'idle',
		value: defaultValue,
	});

	useEffect(() => {
		let cancelled = false;
		setState((prev) => ({ ...prev, status: 'loading' }));
		loader(key).then(
			(value) => !cancelled && setState({ status: 'resolved', value }),
			(error: unknown) => !cancelled && setState({ status: 'error', value: defaultValue, error }),
		);
		return () => {
			cancelled = true;
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [key]);

	return state;
}
