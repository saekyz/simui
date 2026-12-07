import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { SaveIcon, ZapIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

const FREE_THEME_LIMIT = 5;
const name = new FormControl('', { validators: [Validators.required], nonNullable: true });
const changeNote = new FormControl('', { validators: [Validators.required], nonNullable: true });

export function SaveTheme() {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	// TODO inject: private readonly themeHttpService = inject(ThemeHttpService);
	// TODO inject: private readonly authService = inject(AuthService);
	// TODO inject: private readonly router = inject(Router);
	const saveThemeDialogRef = useRef<HTMLElement>(null);
	const signInDialogRef = useRef<HTMLElement>(null);
	const upgradeLimitDialogRef = useRef<HTMLElement>(null);
	const [isSaving, setIsSaving] = useState(false);
	const [open, setOpen] = useState(false);
	const [open2, setOpen2] = useState(false);
	const isUnsaved = themeStorageService.currentTheme()?.source === 'UNSAVED';
	const isEditMode = themeStorageService.isInEditMode();
	const isAtFreeLimit = (() => {
		if (!isFreeUser(authService.currentUser())) return false;
		const savedCount = themeStorageService.themePresets().filter((t) => t.source === 'SAVED').length;
		return savedCount >= FREE_THEME_LIMIT;
	})();
	const canSave = isUnsaved || (isEditMode && themeStorageService.hasUnsavedChanges());
	const hasChanges = themeStorageService.hasUnsavedChanges();
	const saveButtonText = (() => {
		if (isEditMode) {
			return hasChanges ? 'Save Changes' : 'Save';
		}
		return 'Save';
	})();
	function capitalizeFirstChar(control: FormControl): void {
		const value = control.value;
		if (value && value.length > 0) {
			const capitalized = value.charAt(0).toUpperCase() + value.slice(1);
			if (capitalized !== value) {
				control.setValue(capitalized, { emitEvent: false });
			}
		}
	}
	function onSaveClick(event: React.SyntheticEvent) {
		// Check if user is authenticated
		if (!authService.isAuthenticated()) {
			console.log('User not authenticated. Opening sign-in dialog.', signInDialogRef.current);
			signInDialogRef.current?.open();
			return;
		}
		// Check free tier limit before opening save dialog
		if (!isEditMode && isAtFreeLimit) {
			upgradeLimitDialogRef.current?.open();
			return;
		}
		saveThemeDialogRef.current?.open();
	}
	function onDialogStateChange(state: 'open' | 'closed') {
		if (state === 'open') {
			const currentTheme = themeStorageService.currentTheme();
			// Pre-fill name for edit mode
			if (isEditMode && currentTheme) {
				name.setValue(currentTheme.label || '');
			} else {
				name.reset();
			}
			changeNote.reset();
		}
	}
	function onSave(ctx: any): void {
		const currentTheme = themeStorageService.currentTheme();
		if (!currentTheme) {
			return;
		}
		if (!isEditMode) {
			saveNewTheme(ctx);
			return;
		}
		if (changeNote.invalid) {
			changeNote.markAsTouched();
			return;
		}
		updateTheme(ctx);
	}
	function updateTheme(ctx: any): void {
		const currentTheme = themeStorageService.currentTheme();
		const editModeData = themeStorageService.editMode();
		if (editModeData) {
			// Update existing theme
			const updatedTheme: ThemeHistoryPayload = {
				...currentTheme,
				id: editModeData.themeId,
				label: name.value,
				source: 'SAVED',
				changeNote: changeNote.value || undefined,
			};
			setIsSaving(true);
			themeHttpService.updateTheme(editModeData.themeId, updatedTheme).subscribe({
				next: (updated) => {
					themeStorageService.updateTheme(updated, 'UPDATE_THEME');
					themeStorageService.exitEditMode();
					setIsSaving(false);
					ctx.close();
				},
				error: (error) => {
					console.error('Failed to update theme:', error);
					setIsSaving(false);
				},
			});
		}
	}
	function saveNewTheme(ctx: any): void {
		const currentTheme = themeStorageService.currentTheme();
		const editModeData = themeStorageService.editMode();
		// Check if name exists (but allow same name in edit mode)
		const isNameExisted = themeStorageService
			.themePresets()
			.some((t) => t.label === name.value && t.id !== editModeData?.themeId);
		if (isNameExisted) {
			name.setErrors({ nameExisted: true });
			return;
		}
		// Create new theme
		const savedTheme: ThemePreset = {
			...currentTheme,
			label: name.value,
			source: 'SAVED',
		};
		setIsSaving(true);
		themeHttpService.createTheme(savedTheme).subscribe({
			next: (createdTheme) => {
				themeStorageService.updateTheme(createdTheme, 'SAVE_THEME');
				setIsSaving(false);
				ctx.close();
				toast('Theme saved', { description: `"${createdTheme.label}" has been added to your themes.` });
			},
			error: (error) => {
				setIsSaving(false);
				if (error?.status === 402) {
					ctx.close();
					toast('Theme limit reached', {
						description: error.error?.message ?? 'Upgrade to Pro for unlimited saved themes.',
						action: {
							label: 'Upgrade',
							onClick: () => {
								void router.navigate(['/pricing']);
							},
						},
						duration: 8000,
					});
				} else {
					toast('Failed to save theme', { description: 'Something went wrong. Please try again.' });
				}
			},
		});
	}
	return (
		<div>
			<sim-sign-in-dialog hideButton={true} ref={signInDialogRef} />
			<Dialog ref={upgradeLimitDialogRef} open={open} onOpenChange={setOpen}>
				<DialogContent className="w-[420px]">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<ZapIcon className="size-4 text-yellow-500" /> Theme limit reached
						</DialogTitle>
						<DialogDescription>
							Free plan allows up to 5 saved themes. Upgrade to Pro for unlimited themes.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button variant="outline" onClick={() => setOpen(false)}>
							Cancel
						</Button>
						<Button onClick={() => setOpen(false)} asChild>
							<a to="/pricing">
								<ZapIcon className="size-4 text-yellow-500" /> Upgrade to Pro
							</a>
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<Dialog
				onOpenChange={(isOpen) => {
					const event = isOpen ? 'open' : 'closed';
					onDialogStateChange(event);
				}}
				ref={saveThemeDialogRef}
				open={open2}
				onOpenChange={setOpen2}>
				<Button
					size="sm"
					variant={hasChanges ? 'default' : 'ghost'}
					disabled={!canSave}
					onClick={(event) => onSaveClick(event)}>
					<SaveIcon className="size-4" /> {saveButtonText}
				</Button>
				<DialogContent className="w-[500px]">
					<DialogHeader>
						<DialogTitle>{isEditMode ? 'Update theme' : 'Save new theme'}</DialogTitle>
						<DialogDescription>
							{isEditMode ? 'Save changes to your theme.' : 'Enter a name for your theme.'}
						</DialogDescription>
					</DialogHeader>
					<div className="grid gap-4">
						<div className="grid gap-3">
							<FieldGroup>
								<Field className="col-span-2">
									<FieldLabel htmlFor="theme-name">Theme name</FieldLabel>
									<Input id="theme-name" placeholder="Your theme name" onInput={() => capitalizeFirstChar(name)} />
									{name.errors?.['nameExisted'] ? <FieldError>Theme name already exists.</FieldError> : null}
									{name.errors?.['required'] && name.touched ? <FieldError>Theme name is required.</FieldError> : null}
								</Field>
							</FieldGroup>
							{isEditMode ? (
								<FieldGroup>
									<Field className="col-span-2">
										<FieldLabel htmlFor="change-note">Change note</FieldLabel>
										<Input
											id="change-note"
											placeholder="Describe what changed..."
											onInput={() => capitalizeFirstChar(changeNote)}
										/>
										{changeNote.errors?.['required'] && changeNote.touched ? (
											<FieldError>Change note is required.</FieldError>
										) : null}
									</Field>
								</FieldGroup>
							) : null}
						</div>
					</div>
					<DialogFooter>
						<Button variant="outline" disabled={isSaving} onClick={() => setOpen2(false)}>
							Cancel
						</Button>
						<Button type="submit" disabled={name.invalid || isSaving} onClick={() => onSave(ctx)}>
							{isSaving ? (
								<>
									<Spinner className="mr-2 size-4" /> {isEditMode ? 'Updating...' : 'Saving...'}
								</>
							) : (
								<>{isEditMode ? 'Update' : 'Save changes'}</>
							)}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
