import { STORAGE_KEYS } from '@shared/constants/storage-keys';
import type { ColorScheme } from '@shared/types';
import { create } from 'zustand';
import { localStorageService } from './local-storage.service';
import { themeService } from './theme.service';

interface AppearanceState {
	appearance: ColorScheme | undefined;
	setAppearance: (appearance: ColorScheme) => void;
	/** Reads the persisted appearance (browser only). */
	hydrate: () => void;
}

export const useAppearanceStore = create<AppearanceState>((set) => ({
	appearance: undefined,
	setAppearance: (appearance) => {
		set({ appearance });
		if (!localStorageService.setItem(STORAGE_KEYS.APPEARANCE, appearance)) {
			console.error('Failed to save appearance to storage');
		}
		themeService.setAppearance(appearance);
	},
	hydrate: () => {
		const saved = localStorageService.getItem<ColorScheme>(STORAGE_KEYS.APPEARANCE);
		if (saved === 'light' || saved === 'dark') {
			set({ appearance: saved });
		} else if (saved) {
			console.warn('Invalid appearance value in storage:', saved);
		}
	},
}));
