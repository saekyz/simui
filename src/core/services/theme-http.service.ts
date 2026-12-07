import { environment } from '@/environments/environment';
import type {
	ThemeHistoryPayload,
	ThemeListResponse,
	ThemePreset,
	ThemeVersionHistoryEntry,
	ThemeVersionHistoryListResponse,
} from '@shared/types';
import { useAuthStore } from './auth.store';
import { http } from './http';

const apiUrl = () => `${environment.apiUrl}/v1/theme`;
const isAuthenticated = () => useAuthStore.getState().isAuthenticated;

export const themeHttpService = {
	async getThemes(page = 1, pageSize = 50): Promise<ThemePreset[]> {
		if (!isAuthenticated()) return [];
		const response = await http<ThemeListResponse>(apiUrl(), {
			params: { page: page.toString(), pageSize: pageSize.toString() },
		});
		return response.items;
	},

	createTheme(theme: ThemePreset): Promise<ThemePreset> {
		return http<ThemePreset>(apiUrl(), {
			method: 'POST',
			body: { id: theme.id, label: theme.label, styles: theme.styles },
		});
	},

	async updateTheme(themeId: string, theme: ThemeHistoryPayload): Promise<ThemePreset> {
		if (!isAuthenticated()) return {} as ThemePreset;
		return http<ThemePreset>(`${apiUrl()}/${themeId}`, {
			method: 'PUT',
			body: { label: theme.label, styles: theme.styles, changeNote: theme.changeNote },
		});
	},

	async deleteTheme(themeId: string): Promise<void> {
		if (!isAuthenticated()) return;
		await http<void>(`${apiUrl()}/${themeId}`, { method: 'DELETE' });
	},

	async getThemeHistory(themeId: string, page = 1, pageSize = 20): Promise<ThemeVersionHistoryEntry[]> {
		if (!isAuthenticated()) return [];
		const response = await http<ThemeVersionHistoryListResponse>(`${apiUrl()}/${themeId}/history`, {
			params: { page: page.toString(), pageSize: pageSize.toString() },
		});
		return response.history;
	},
};
