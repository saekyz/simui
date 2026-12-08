import { Button } from '@/components/ui/button';
import { EditorHistory } from '@/features/theme-editor/editor-history';
import { SaveTheme } from '@/features/theme-editor/save-theme';
import { ThemeCodeSheet } from '@/features/theme-editor/view-code-dialog';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import { RotateCcwIcon, UndoIcon } from 'lucide-react';

export function ThemeAction() {
	const themeStorageService = useThemeStorageStore();
	const history = themeStorageService.history;
	const currentPreset = themeStorageService.currentTheme;
	const disabledUndo = history.length <= 1;
	const disabledReset = history.length <= 1;
	function undo(): void {
		themeStorageService.undoHistoryEntry();
	}
	function reset(): void {
		themeStorageService.reset();
	}
	return (
		<div className="flex h-full items-center justify-end gap-2">
			<Button size="sm" variant="ghost" disabled={disabledUndo} onClick={() => undo()}>
				<UndoIcon className="size-4" />
			</Button>
			<Button size="sm" variant="ghost" disabled={disabledReset} onClick={() => reset()}>
				<RotateCcwIcon className="size-4" /> Reset
			</Button>
			<EditorHistory />
			<div className="bg-input h-full w-px" />
			<SaveTheme />
			<ThemeCodeSheet preset={currentPreset} />
		</div>
	);
}
