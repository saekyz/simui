import { Button } from '@/components/ui/button';
import { RotateCcwIcon, UndoIcon } from 'lucide-react';

export function ThemeAction() {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	const history = themeStorageService.history;
	const currentPreset = themeStorageService.currentTheme;
	const disabledUndo = history().length <= 1;
	const disabledReset = history().length <= 1;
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
			<sim-editor-history />
			<div className="bg-input h-full w-px" />
			<sim-save-theme />
			<sim-theme-code-sheet preset={currentPreset()} />
		</div>
	);
}
