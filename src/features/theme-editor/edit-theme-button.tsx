import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ClipboardXIcon, PencilIcon } from 'lucide-react';

export function EditThemeButton() {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	const currentPreset = themeStorageService.currentTheme;
	const isEditMode = themeStorageService.isInEditMode();
	const canEdit = (() => {
		const preset = currentPreset();
		return preset?.source === 'SAVED';
	})();
	function onEditTheme(): void {
		themeStorageService.enterEditMode(currentPreset());
	}
	function onDiscardChanges(): void {
		themeStorageService.discardChanges();
	}
	return (
		<div className="inline-flex">
			{canEdit ? (
				<>
					{isEditMode ? (
						<Tooltip>
							<TooltipTrigger asChild>
								<Button size="icon-sm" variant="outline" onClick={() => onDiscardChanges()}>
									<ClipboardXIcon className="size-4" />
								</Button>
							</TooltipTrigger>
							<TooltipContent>Discard changes</TooltipContent>
						</Tooltip>
					) : (
						<Tooltip>
							<TooltipTrigger asChild>
								<Button size="icon-sm" variant="outline" onClick={() => onEditTheme()}>
									<PencilIcon className="size-4" />
								</Button>
							</TooltipTrigger>
							<TooltipContent>Edit theme</TooltipContent>
						</Tooltip>
					)}
				</>
			) : null}
		</div>
	);
}
