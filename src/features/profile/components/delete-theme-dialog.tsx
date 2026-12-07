import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemePreset } from '@shared/types';
import { TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export interface DeleteThemeDialogProps {
	/** Theme to delete; the dialog is open while it is set. */
	theme: ThemePreset | null;
	onClose: () => void;
}

export function DeleteThemeDialog({ theme, onClose }: DeleteThemeDialogProps) {
	const deleteTheme = useThemeStorageStore((s) => s.deleteTheme);
	const [confirmationInput, setConfirmationInput] = useState('');
	const [isDeleting, setIsDeleting] = useState(false);
	const isConfirmed = confirmationInput === theme?.label;

	const close = () => {
		setConfirmationInput('');
		onClose();
	};

	async function confirm(): Promise<void> {
		if (!theme) return;
		setIsDeleting(true);
		try {
			await deleteTheme(theme);
			toast('Theme deleted', { description: `"${theme.label}" has been permanently deleted.` });
			close();
		} catch {
			toast('Failed to delete theme', { description: 'Something went wrong. Please try again.' });
		} finally {
			setIsDeleting(false);
		}
	}
	return (
		<div>
			<Dialog open={theme !== null} onOpenChange={(open) => !open && close()}>
				<DialogContent className="top-1/2 left-1/2 max-h-[calc(100vh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-lg sm:max-h-[min(640px,80vh)] sm:max-w-[400px]">
					<div className="flex flex-col items-center gap-2">
						<div className="flex size-9 shrink-0 items-center justify-center rounded-full border">
							<TriangleAlertIcon className="size-4" />
						</div>
						<DialogHeader>
							<h2 className="text-center text-lg font-semibold">Delete Theme</h2>
							<DialogDescription className="text-center">
								This action cannot be undone. To confirm, please enter the theme name{' '}
								<span className="text-primary font-semibold">{theme?.label}</span> .
							</DialogDescription>
						</DialogHeader>
						<Label className="mt-2 w-full" htmlFor="delete-input">
							Theme name
						</Label>
						<Input
							className="h-9 w-full"
							id="delete-input"
							type="text"
							placeholder="Type theme name to confirm"
							value={confirmationInput}
							onChange={(e) => setConfirmationInput(e.target.value)}
							disabled={isDeleting}
						/>
					</div>
					<DialogFooter className="flex-row gap-3 sm:space-x-0">
						<Button className="h-9 flex-1" variant="outline" disabled={isDeleting} onClick={close}>
							Cancel
						</Button>
						<Button
							className="flex-1"
							type="submit"
							variant="destructive"
							disabled={!isConfirmed || isDeleting}
							onClick={() => confirm()}>
							{isDeleting ? 'Deleting...' : 'Delete'}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
