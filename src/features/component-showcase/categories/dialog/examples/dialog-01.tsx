import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTrigger,
} from '@/components/ui/dialog';
import { useState } from 'react';

export function Dialog01() {
	const [dialogOpen, setDialogOpen] = useState(false);
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-01-button" variant="outline">
						Confirm dialog
					</Button>
				</DialogTrigger>
				<DialogContent>
					<DialogHeader>
						<h2 className="text-lg font-semibold">Are you sure?</h2>
						<DialogDescription>
							Take a moment to review the details provided to ensure you understand the implications.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button size="sm" variant="outline" onClick={() => closeDialog()}>
							Cancel
						</Button>
						<Button size="sm" type="submit" onClick={() => closeDialog()}>
							Okay
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
