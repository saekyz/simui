import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { SelectorColorPreview } from '@/features/theme-editor/selector-color-preview';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemePreset } from '@shared/types/theme';
import { CheckIcon, ChevronDownIcon, SearchIcon } from 'lucide-react';
import * as React from 'react';
import { useState } from 'react';

export function ThemeSelector() {
	const themeStorageService = useThemeStorageStore();
	const themes = themeStorageService.themePresets;
	const currentPreset = themeStorageService.currentTheme;
	const [searchQuery, setSearchQuery] = useState('');
	const [temporarySelectedPreset, setTemporarySelectedPreset] = useState<ThemePreset | null>(null);
	const [confirmOpen, setConfirmOpen] = useState(false);
	const isEditMode = themeStorageService.isInEditMode();
	const filteredPresets = (() => {
		const query = searchQuery.toLowerCase();
		const result = themes.filter((preset) => preset?.label?.toLowerCase().includes(query));
		return result;
	})();
	const filteredSavedPresets = filteredPresets.filter((preset) => preset.source === 'SAVED');
	const filteredBuildInPresets = filteredPresets.filter((preset) => preset.source === 'BUILT_IN');
	function onSearch(event: React.SyntheticEvent): void {
		const input = event.target as HTMLInputElement;
		setSearchQuery(input.value);
	}
	function onPresetSelect(preset: ThemePreset) {
		if (preset.id === currentPreset?.id) {
			return;
		}
		// Check for unsaved changes in edit mode
		if (themeStorageService.hasUnsavedChanges && themeStorageService.isInEditMode()) {
			setTemporarySelectedPreset(preset);
			setConfirmOpen(true);
			return;
		}
		if (currentPreset.source === 'UNSAVED') {
			setTemporarySelectedPreset(preset);
			setConfirmOpen(true);
			return;
		}
		themeStorageService.selectTheme(preset);
	}
	function _onEditTheme() {
		// Enter edit mode
		themeStorageService.enterEditMode(currentPreset);
	}
	function _onDiscardChanges() {
		themeStorageService.discardChanges();
	}
	function cancelChangeTheme() {
		setConfirmOpen(false);
		setTemporarySelectedPreset(null);
	}
	function confirmChangeTheme() {
		const temporaryTheme = temporarySelectedPreset;
		if (!temporaryTheme) {
			return;
		}
		setConfirmOpen(false);
		// Exit edit mode if in edit mode
		if (themeStorageService.isInEditMode()) {
			themeStorageService.exitEditMode();
		}
		themeStorageService.selectTheme(temporaryTheme);
		setTemporarySelectedPreset(null);
	}
	function getConfirmMessage(): string {
		if (themeStorageService.isInEditMode() && themeStorageService.hasUnsavedChanges) {
			return 'You have unsaved changes to this theme. Changing themes will discard your edits. Do you want to continue?';
		}
		return 'You have unsaved changes in your current theme. Changing the theme will discard these changes. Do you want to continue?';
	}
	function getConfirmButtonText(): string {
		return themeStorageService.isInEditMode() ? 'Discard Changes' : 'Okay';
	}
	return (
		<div className="w-full max-w-100">
			<Popover>
				<PopoverTrigger asChild>
					<Button className="w-full flex-1 justify-between border" variant="outline" size="sm">
						<span className="flex flex-1 items-center gap-2 truncate">
							<span className="flex-1 truncate text-left">{currentPreset.label ?? 'Select a theme'}</span>
							{isEditMode ? (
								<Badge className="text-xs" variant="secondary">
									Editing
								</Badge>
							) : null}
						</span>
						<ChevronDownIcon className="size-4" />
					</Button>
				</PopoverTrigger>
				<PopoverContent
					className="grid w-80 gap-0 overflow-hidden rounded-xl p-0"
					sideOffset={5}
					align="start"
					onOpenAutoFocus={(event) => event.preventDefault()}>
					<div className="p-1">
						<InputGroup>
							<InputGroupInput
								className="h-8"
								placeholder="Search..."
								value={searchQuery}
								onChange={(event) => onSearch(event)}
								onClick={(event) => event.stopPropagation()}
							/>
							<InputGroupAddon>
								<SearchIcon />
							</InputGroupAddon>
						</InputGroup>
					</div>
					<Separator />
					<div className="grid h-fit max-h-100 gap-1 overflow-y-auto py-1">
						{filteredSavedPresets.length > 0 ? (
							<>
								<span className="text-muted-foreground px-2 pt-2 text-xs">My Themes</span>
								{filteredSavedPresets.map((preset, index) => (
									<div key={index} className="px-1">
										<button
											className="hover:bg-accent h-8 w-full rounded-md px-2 text-left text-base"
											onClick={() => onPresetSelect(preset)}
											onKeyDown={(event) => event.stopPropagation()}>
											<span className="flex items-center justify-between gap-2 text-sm">
												<SelectorColorPreview preset={preset} />
												<span className="flex-1 truncate text-left">{preset.label}</span>
												{preset.id === currentPreset.id ? <CheckIcon className="size-4" /> : null}
											</span>
										</button>
									</div>
								))}
								<Separator />
							</>
						) : null}
						{filteredBuildInPresets.length > 0 ? (
							<span className="text-muted-foreground px-2 pt-2 text-xs">Built-in Themes</span>
						) : null}
						{filteredBuildInPresets.length ? (
							filteredBuildInPresets.map((preset, index) => (
								<div key={index} className="px-1">
									<button
										className="hover:bg-accent h-8 w-full rounded-md px-2 text-left text-base"
										onClick={() => onPresetSelect(preset)}
										onKeyDown={(event) => event.stopPropagation()}>
										<span className="flex items-center justify-between gap-2 text-sm">
											<SelectorColorPreview preset={preset} />
											<span className="flex-1 truncate text-left">{preset.label}</span>
											{preset.id === currentPreset.id ? <CheckIcon className="size-4" /> : null}
										</span>
									</button>
								</div>
							))
						) : (
							<div className="text-muted-foreground h-20 items-center px-2 py-1.5 text-center text-sm">
								No themes found.
							</div>
						)}
					</div>
				</PopoverContent>
			</Popover>
			<Dialog
				open={confirmOpen}
				onOpenChange={(open) => {
					setConfirmOpen(open);
					if (!open) setTemporarySelectedPreset(null);
				}}>
				<DialogContent className="top-1/2 left-1/2 max-h-[calc(100vh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-lg sm:max-h-[min(640px,80vh)] sm:max-w-[400px]">
					<DialogHeader>
						<DialogTitle className="leading-normal">Unsaved Changes</DialogTitle>
						<DialogDescription>{getConfirmMessage()}</DialogDescription>
					</DialogHeader>
					<DialogFooter className="gap-3 sm:space-x-0">
						<Button variant="outline" onClick={() => cancelChangeTheme()}>
							Cancel
						</Button>
						<Button type="submit" onClick={() => confirmChangeTheme()}>
							{getConfirmButtonText()}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
