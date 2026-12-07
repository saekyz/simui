import { STORAGE_KEYS } from '@shared/constants/storage-keys';
import {
	BUILT_IN_PRESETS,
	DEFAULT_PRESET,
	HISTORY_CLEANUP_THRESHOLD,
	MAX_HISTORY_SIZE,
} from '@shared/constants/theme-presets';
import type { ColorType, HistoryAction, HistoryValue, ThemeHistory, ThemePreset, ThemeStyleProps } from '@shared/types';
import { create } from 'zustand';
import { useAppearanceStore } from './appearance.store';
import { useAuthStore } from './auth.store';
import { localStorageService } from './local-storage.service';
import { themeHttpService } from './theme-http.service';
import { themeService } from './theme.service';

interface EditMode {
	themeId: string;
	originalTheme: ThemePreset;
}

export interface ThemeStorageState {
	history: ThemeHistory[];
	colorType: ColorType;
	themePresets: ThemePreset[];
	editMode: EditMode | null;
	hasUnsavedChanges: boolean;
	currentTheme: ThemePreset;
	userThemesLoading: boolean;

	init: () => void;
	reloadUserThemes: () => Promise<void>;
	selectTheme: (preset: ThemePreset) => void;
	setColorType: (colorType: ColorType) => void;
	addHistoryEntry: (entry: ThemeHistory) => void;
	undoHistoryEntry: () => void;
	restore: (historyItem: ThemeHistory) => void;
	addThemePreset: (preset: ThemePreset) => void;
	addHistory: (preset: ThemePreset, action: HistoryAction, values?: HistoryValue) => void;
	changeColor: (key: keyof ThemeStyleProps, value: string, action?: HistoryAction) => void;
	changeColorForBothModes: (key: keyof ThemeStyleProps, value: string, action?: HistoryAction) => void;
	reset: () => void;
	updateTheme: (theme: ThemePreset, action: HistoryAction) => void;
	deleteTheme: (theme: ThemePreset) => Promise<void>;
	enterEditMode: (theme: ThemePreset) => void;
	exitEditMode: () => void;
	isInEditMode: () => boolean;
	markAsChanged: () => void;
	discardChanges: () => void;
	cleanupHistory: () => void;
	getHistoryStats: () => { count: number; size: string; nearLimit: boolean };
}

const saveHistory = (history: ThemeHistory[], errorMessage: string) => {
	if (!localStorageService.setItem(STORAGE_KEYS.HISTORY, history)) console.error(errorMessage);
};

const applyEntry = (oldId: string, preset: ThemePreset): ThemeHistory => ({
	preset,
	timestamp: Date.now(),
	action: 'APPLY',
	values: { oldValue: oldId, newValue: preset.id, targetKey: 'selector', colorScheme: 'light' },
});

let initialized = false;

export const useThemeStorageStore = create<ThemeStorageState>((set, get) => {
	const toUnsaved = (preset: ThemePreset): ThemePreset =>
		preset.source !== 'UNSAVED' && !get().isInEditMode()
			? { ...preset, id: crypto.randomUUID(), source: 'UNSAVED', label: 'Custom theme (unsaved)' }
			: preset;

	return {
		history: [],
		colorType: 'hex',
		themePresets: BUILT_IN_PRESETS,
		editMode: null,
		hasUnsavedChanges: false,
		currentTheme: DEFAULT_PRESET,
		userThemesLoading: false,

		init: () => {
			if (initialized || typeof window === 'undefined') return;
			initialized = true;

			const savedColorType = localStorageService.getItem<ColorType>(STORAGE_KEYS.COLOR_TYPE);
			if (savedColorType) set({ colorType: savedColorType });

			const savedHistory = localStorageService.getItem<ThemeHistory[]>(STORAGE_KEYS.HISTORY);
			if (Array.isArray(savedHistory)) {
				let historyToLoad = savedHistory;
				if (savedHistory.length > MAX_HISTORY_SIZE) {
					historyToLoad = savedHistory.slice(-HISTORY_CLEANUP_THRESHOLD);
					console.warn(
						`History was too large (${savedHistory.length} entries), trimmed to ${historyToLoad.length} entries`,
					);
					localStorageService.setItem(STORAGE_KEYS.HISTORY, historyToLoad);
				}
				set({ history: historyToLoad });
			} else if (savedHistory) {
				console.warn('Invalid history format in storage:', typeof savedHistory);
			}

			// Apply the current theme whenever it or the appearance changes.
			const apply = () => {
				const appearance = useAppearanceStore.getState().appearance;
				const theme = get().currentTheme;
				if (theme && appearance) themeService.applyTheme(theme, appearance);
			};
			useAppearanceStore.subscribe((state, prev) => state.appearance !== prev.appearance && apply());
			useThemeStorageStore.subscribe((state, prev) => state.currentTheme !== prev.currentTheme && apply());
			apply();

			// Combine built-in themes with the user's saved themes whenever auth changes.
			useAuthStore.subscribe((state, prev) => {
				if (state.isAuthenticated !== prev.isAuthenticated) void get().reloadUserThemes();
			});
			void get().reloadUserThemes();
		},

		reloadUserThemes: async () => {
			if (!useAuthStore.getState().isAuthenticated) {
				set({ themePresets: BUILT_IN_PRESETS });
				return;
			}
			set({ userThemesLoading: true });
			try {
				const userThemes = await themeHttpService.getThemes();
				set({ themePresets: [...BUILT_IN_PRESETS, ...userThemes] });
			} catch (error) {
				console.error('Failed to load user themes:', error);
			} finally {
				set({ userThemesLoading: false });
			}
		},

		selectTheme: (preset) => {
			if (!preset?.id || !preset.styles) {
				console.error('Invalid theme preset provided');
				return;
			}
			get().exitEditMode();
			const initialHistory = applyEntry(get().currentTheme.id, preset);
			set({ currentTheme: preset, history: [initialHistory] });
			localStorageService.setItem(STORAGE_KEYS.HISTORY, [initialHistory]);
		},

		setColorType: (colorType) => {
			set({ colorType });
			if (!localStorageService.setItem(STORAGE_KEYS.COLOR_TYPE, colorType)) {
				console.error('Failed to save color type to storage');
			}
		},

		addHistoryEntry: (entry) => {
			if (!entry?.preset || !entry.timestamp || !entry.action) {
				console.error('Invalid history entry provided');
				return;
			}
			let newHistory = [...get().history, entry];
			if (newHistory.length > MAX_HISTORY_SIZE) {
				newHistory = newHistory.slice(newHistory.length - HISTORY_CLEANUP_THRESHOLD);
			}
			set({ history: newHistory });
			saveHistory(newHistory, 'Failed to save history to storage');
		},

		undoHistoryEntry: () => {
			const history = get().history;
			if (history.length === 1) return;
			const newHistory = history.slice(0, -1);
			const lastEntry = newHistory.at(-1);
			set(lastEntry?.preset ? { history: newHistory, currentTheme: lastEntry.preset } : { history: newHistory });
			saveHistory(newHistory, 'Failed to save history after undo');
		},

		restore: (historyItem) => {
			if (!historyItem?.preset || !historyItem.timestamp) {
				console.error('Invalid history item provided');
				return;
			}
			const history = get().history;
			const index = history.findIndex(
				(h) => h.timestamp === historyItem.timestamp && h.preset.id === historyItem.preset.id,
			);
			if (index !== -1) {
				const restored = history.slice(0, index + 1);
				set({ history: restored });
				saveHistory(restored, 'Failed to save history after restore');
			}
		},

		addThemePreset: (preset) => {
			if (!preset?.id || !preset.styles) {
				console.error('Invalid theme preset provided');
				return;
			}
			set({ themePresets: [...get().themePresets, preset] });
		},

		addHistory: (preset, action, values) => {
			if (!preset || !action) {
				console.error('Invalid preset or action provided');
				return;
			}
			set({ currentTheme: preset });
			get().addHistoryEntry({ values, preset, timestamp: Date.now(), action });
		},

		changeColor: (key, value, action = 'CHANGE_COLOR') => {
			const appearance = useAppearanceStore.getState().appearance;
			let currentPreset = get().currentTheme;
			if (!currentPreset || !appearance) {
				console.error('No current theme or appearance available');
				return;
			}
			if (!currentPreset.styles?.[appearance]) {
				console.error('Invalid theme structure');
				return;
			}
			if (get().isInEditMode()) get().markAsChanged();
			currentPreset = toUnsaved(currentPreset);
			const oldValue = currentPreset.styles[appearance][key];
			const newPreset: ThemePreset = {
				...currentPreset,
				styles: {
					...currentPreset.styles,
					[appearance]: { ...currentPreset.styles[appearance], [key]: value },
				},
			};
			get().addHistory(newPreset, action, {
				targetKey: key,
				oldValue: oldValue ?? 'empty',
				newValue: value,
				colorScheme: appearance,
			});
		},

		changeColorForBothModes: (key, value, action = 'CHANGE_PROPERTY') => {
			const appearance = useAppearanceStore.getState().appearance;
			let currentPreset = get().currentTheme;
			if (!currentPreset || !appearance) {
				console.error('No current theme or appearance available');
				return;
			}
			if (!currentPreset.styles?.light || !currentPreset.styles?.dark) {
				console.error('Invalid theme structure');
				return;
			}
			if (get().isInEditMode()) get().markAsChanged();
			currentPreset = toUnsaved(currentPreset);
			const oldValue = currentPreset.styles[appearance][key];
			const newPreset: ThemePreset = {
				...currentPreset,
				styles: {
					light: { ...currentPreset.styles.light, [key]: value },
					dark: { ...currentPreset.styles.dark, [key]: value },
				},
			};
			get().addHistory(newPreset, action, {
				targetKey: key,
				oldValue: oldValue ?? 'empty',
				newValue: value,
				colorScheme: appearance,
			});
		},

		reset: () => {
			const history = get().history;
			if (history.length === 0) return;
			const resetHistory = [history[0]];
			set({ history: resetHistory, currentTheme: history[0].preset });
			saveHistory(resetHistory, 'Failed to save reset data to storage');
		},

		updateTheme: (theme, action) => {
			if (!theme?.id || !action) {
				console.error('Invalid theme or action provided');
				return;
			}
			const presets = get().themePresets;
			const exists = presets.some((t) => t.id === theme.id);
			const initialHistory = applyEntry(get().currentTheme.id, theme);
			set({
				themePresets: exists ? presets.map((t) => (t.id === theme.id ? theme : t)) : [...presets, theme],
				history: [initialHistory],
				currentTheme: theme,
			});
			saveHistory([initialHistory], 'Failed to save updated theme to storage');
		},

		deleteTheme: async (theme) => {
			if (!theme?.id) {
				console.error('Invalid theme provided');
				return;
			}
			if (theme.source !== 'SAVED') {
				console.error('Can only delete saved themes');
				return;
			}
			try {
				await themeHttpService.deleteTheme(theme.id);
				set({ themePresets: get().themePresets.filter((t) => t.id !== theme.id) });
				if (get().currentTheme.id === theme.id) get().selectTheme(DEFAULT_PRESET);
				if (get().editMode?.themeId === theme.id) get().exitEditMode();
			} catch (error) {
				console.error('Failed to delete theme:', error);
				throw error;
			}
		},

		enterEditMode: (theme) => {
			if (!theme?.id || theme.source !== 'SAVED') {
				console.error('Can only edit saved themes');
				return;
			}
			set({ editMode: { themeId: theme.id, originalTheme: structuredClone(theme) }, hasUnsavedChanges: false });
		},

		exitEditMode: () => set({ editMode: null, hasUnsavedChanges: false }),

		isInEditMode: () => get().editMode !== null,

		markAsChanged: () => {
			if (get().isInEditMode()) set({ hasUnsavedChanges: true });
		},

		discardChanges: () => {
			const original = get().editMode?.originalTheme;
			if (original) {
				get().selectTheme(original);
				get().exitEditMode();
			}
		},

		cleanupHistory: () => {
			const history = get().history;
			if (history.length > HISTORY_CLEANUP_THRESHOLD) {
				const trimmed = history.slice(-HISTORY_CLEANUP_THRESHOLD);
				set({ history: trimmed });
				saveHistory(trimmed, 'Failed to save cleaned history');
			}
		},

		getHistoryStats: () => {
			const history = get().history;
			return {
				count: history.length,
				size: `${(JSON.stringify(history).length / 1024).toFixed(2)} KB`,
				nearLimit: history.length > HISTORY_CLEANUP_THRESHOLD,
			};
		},
	};
});

/** Current theme styles for the active appearance. */
export function useCurrentThemeStyles(): ThemeStyleProps | null {
	const theme = useThemeStorageStore((s) => s.currentTheme);
	const appearance = useAppearanceStore((s) => s.appearance);
	return theme && appearance ? theme.styles[appearance] : null;
}
