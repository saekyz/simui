import { localStorageService } from '@core/services/local-storage.service';
import { STORAGE_KEYS } from '@shared/constants/storage-keys';

export const DEFAULT_TASK_TABLE_COLUMNS = { id: true, title: true, status: true, priority: true } as const;

/** Persists the task table's selected columns in local storage. */
export const taskLocalStorageService = {
	saveTaskTableColumns(value: Record<string, boolean>): void {
		localStorageService.setItem(STORAGE_KEYS.TASK_SETTINGS, { selectedColumns: value });
	},

	getTaskTableColumns(): Record<string, boolean> {
		const settings = localStorageService.getItem<{ selectedColumns: Record<string, boolean> }>(
			STORAGE_KEYS.TASK_SETTINGS,
		);
		return settings?.selectedColumns ?? { ...DEFAULT_TASK_TABLE_COLUMNS };
	},
};
