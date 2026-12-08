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
import { SignInDialog } from '@/core/shell/sign-in-dialog';
import { isFreeUser } from '@core/models/user-role';
import { useAuthStore } from '@core/services/auth.store';
import { HttpError } from '@core/services/http';
import { themeHttpService } from '@core/services/theme-http.service';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemeHistoryPayload, ThemePreset } from '@shared/types/theme';
import { SaveIcon, ZapIcon } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';

const FREE_THEME_LIMIT = 5;

const capitalizeFirstChar = (value: string) => (value ? value.charAt(0).toUpperCase() + value.slice(1) : value);

export function SaveTheme() {
	const themeStorageService = useThemeStorageStore();
	const authService = useAuthStore();
	const navigate = useNavigate();
	const [isSaving, setIsSaving] = useState(false);
	const [signInOpen, setSignInOpen] = useState(false);
	const [limitOpen, setLimitOpen] = useState(false);
	const [saveOpen, setSaveOpen] = useState(false);
	const [name, setName] = useState('');
	const [nameTouched, setNameTouched] = useState(false);
	const [nameExisted, setNameExisted] = useState(false);
	const [changeNote, setChangeNote] = useState('');
	const [changeNoteTouched, setChangeNoteTouched] = useState(false);
	const isUnsaved = themeStorageService.currentTheme?.source === 'UNSAVED';
	const isEditMode = themeStorageService.isInEditMode();
	const isAtFreeLimit = (() => {
		if (!isFreeUser(authService.user)) return false;
		const savedCount = themeStorageService.themePresets.filter((t) => t.source === 'SAVED').length;
		return savedCount >= FREE_THEME_LIMIT;
	})();
	const canSave = isUnsaved || (isEditMode && themeStorageService.hasUnsavedChanges);
	const hasChanges = themeStorageService.hasUnsavedChanges;
	const saveButtonText = isEditMode && hasChanges ? 'Save Changes' : 'Save';
	const nameInvalid = !name || nameExisted;

	function openSaveDialog() {
		const currentTheme = themeStorageService.currentTheme;
		// Pre-fill name for edit mode
		setName(isEditMode && currentTheme ? currentTheme.label || '' : '');
		setNameTouched(false);
		setNameExisted(false);
		setChangeNote('');
		setChangeNoteTouched(false);
		setSaveOpen(true);
	}

	function onSaveClick() {
		if (!authService.isAuthenticated) {
			setSignInOpen(true);
			return;
		}
		// Check free tier limit before opening save dialog
		if (!isEditMode && isAtFreeLimit) {
			setLimitOpen(true);
			return;
		}
		openSaveDialog();
	}

	function onSave(): void {
		if (!themeStorageService.currentTheme) return;
		if (!isEditMode) {
			void saveNewTheme();
			return;
		}
		if (!changeNote) {
			setChangeNoteTouched(true);
			return;
		}
		void updateTheme();
	}

	async function updateTheme(): Promise<void> {
		const currentTheme = themeStorageService.currentTheme;
		const editModeData = themeStorageService.editMode;
		if (!editModeData) return;
		const updatedTheme: ThemeHistoryPayload = {
			...currentTheme,
			id: editModeData.themeId,
			label: name,
			source: 'SAVED',
			changeNote: changeNote || undefined,
		};
		setIsSaving(true);
		try {
			const updated = await themeHttpService.updateTheme(editModeData.themeId, updatedTheme);
			themeStorageService.updateTheme(updated, 'UPDATE_THEME');
			themeStorageService.exitEditMode();
			setSaveOpen(false);
		} catch (error) {
			console.error('Failed to update theme:', error);
		} finally {
			setIsSaving(false);
		}
	}

	async function saveNewTheme(): Promise<void> {
		const currentTheme = themeStorageService.currentTheme;
		const editModeData = themeStorageService.editMode;
		// Check if name exists (but allow same name in edit mode)
		const isNameExisted = themeStorageService.themePresets.some(
			(t) => t.label === name && t.id !== editModeData?.themeId,
		);
		if (isNameExisted) {
			setNameExisted(true);
			return;
		}
		const savedTheme: ThemePreset = { ...currentTheme, label: name, source: 'SAVED' };
		setIsSaving(true);
		try {
			const createdTheme = await themeHttpService.createTheme(savedTheme);
			themeStorageService.updateTheme(createdTheme, 'SAVE_THEME');
			setSaveOpen(false);
			toast('Theme saved', { description: `"${createdTheme.label}" has been added to your themes.` });
		} catch (error) {
			if (error instanceof HttpError && error.status === 402) {
				setSaveOpen(false);
				toast('Theme limit reached', {
					description:
						(error.body as { message?: string } | undefined)?.message ?? 'Upgrade to Pro for unlimited saved themes.',
					action: { label: 'Upgrade', onClick: () => void navigate('/pricing') },
					duration: 8000,
				});
			} else {
				toast('Failed to save theme', { description: 'Something went wrong. Please try again.' });
			}
		} finally {
			setIsSaving(false);
		}
	}
	return (
		<>
			<SignInDialog hideButton open={signInOpen} onOpenChange={setSignInOpen} />
			<Dialog open={limitOpen} onOpenChange={setLimitOpen}>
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
						<Button variant="outline" onClick={() => setLimitOpen(false)}>
							Cancel
						</Button>
						<Button onClick={() => setLimitOpen(false)} asChild>
							<Link to="/pricing">
								<ZapIcon className="size-4 text-yellow-500" /> Upgrade to Pro
							</Link>
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<Button size="sm" variant={hasChanges ? 'default' : 'ghost'} disabled={!canSave} onClick={onSaveClick}>
				<SaveIcon className="size-4" /> {saveButtonText}
			</Button>
			<Dialog open={saveOpen} onOpenChange={setSaveOpen}>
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
									<Input
										id="theme-name"
										placeholder="Your theme name"
										value={name}
										aria-invalid={(nameTouched && !name) || nameExisted}
										onChange={(event) => {
											setName(capitalizeFirstChar(event.target.value));
											setNameExisted(false);
										}}
										onBlur={() => setNameTouched(true)}
									/>
									{nameExisted ? <FieldError>Theme name already exists.</FieldError> : null}
									{!name && nameTouched ? <FieldError>Theme name is required.</FieldError> : null}
								</Field>
							</FieldGroup>
							{isEditMode ? (
								<FieldGroup>
									<Field className="col-span-2">
										<FieldLabel htmlFor="change-note">Change note</FieldLabel>
										<Input
											id="change-note"
											placeholder="Describe what changed..."
											value={changeNote}
											aria-invalid={changeNoteTouched && !changeNote}
											onChange={(event) => setChangeNote(capitalizeFirstChar(event.target.value))}
											onBlur={() => setChangeNoteTouched(true)}
										/>
										{!changeNote && changeNoteTouched ? <FieldError>Change note is required.</FieldError> : null}
									</Field>
								</FieldGroup>
							) : null}
						</div>
					</div>
					<DialogFooter>
						<Button variant="outline" disabled={isSaving} onClick={() => setSaveOpen(false)}>
							Cancel
						</Button>
						<Button type="submit" disabled={nameInvalid || isSaving} onClick={onSave}>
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
		</>
	);
}
