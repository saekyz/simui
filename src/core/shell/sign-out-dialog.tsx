import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader } from '@/components/ui/dialog';
import { useAuthStore } from '@core/services/auth.store';

export interface SignOutDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

/**
 * Sign-out confirmation. Rendered outside the user dropdown (Radix unmounts menu content on
 * close), so the trigger item only flips `open`.
 */
export function SignOutDialog({ open, onOpenChange }: SignOutDialogProps) {
	const signOut = useAuthStore((s) => s.signOut);
	// Parity: both buttons sign out, as in the Angular dialog.
	const closeDialog = () => {
		signOut();
		onOpenChange(false);
	};
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="top-1/2 left-1/2 max-h-[calc(100vh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-lg sm:max-h-[min(640px,80vh)] sm:max-w-[400px]">
				<DialogHeader>
					<h2 className="text-lg font-semibold">Sign Out?</h2>
					<DialogDescription>Are you sure you want to sign out of your account?</DialogDescription>
				</DialogHeader>
				<DialogFooter className="gap-3 sm:space-x-0">
					<Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
						Cancel
					</Button>
					<Button variant="destructive" size="sm" onClick={closeDialog}>
						Okay
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
