const isBrowser = () => typeof window !== 'undefined' && typeof localStorage !== 'undefined';

/** Safe localStorage helpers (no-ops during prerender). */
export const localStorageService = {
	getItem<T>(key: string): T | null {
		if (!isBrowser()) return null;
		try {
			const item = localStorage.getItem(key);
			if (!item) return null;
			try {
				return JSON.parse(item) as T;
			} catch {
				// Plain strings are stored without JSON encoding.
				return item as unknown as T;
			}
		} catch (error) {
			console.error(`Failed to get item from localStorage for key "${key}":`, error);
			return null;
		}
	},

	setItem(key: string, value: unknown): boolean {
		if (!isBrowser()) return false;
		try {
			localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
			return true;
		} catch (error) {
			console.error(`Failed to set item in localStorage for key "${key}":`, error);
			if (error instanceof Error) {
				if (error.name === 'QuotaExceededError') {
					console.error('localStorage quota exceeded. Consider clearing old data.');
				} else if (error.name === 'SecurityError') {
					console.error('localStorage access denied. Storage may be disabled.');
				}
			}
			return false;
		}
	},

	removeItem(key: string): boolean {
		if (!isBrowser()) return false;
		try {
			localStorage.removeItem(key);
			return true;
		} catch (error) {
			console.error(`Failed to remove item from localStorage for key "${key}":`, error);
			return false;
		}
	},

	clear(): boolean {
		if (!isBrowser()) return false;
		try {
			localStorage.clear();
			return true;
		} catch (error) {
			console.error('Failed to clear localStorage:', error);
			return false;
		}
	},
};
