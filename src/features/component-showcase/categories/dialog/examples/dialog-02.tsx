import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTrigger,
} from '@/components/ui/dialog';
import { CircleAlertIcon } from 'lucide-react';
import { useState } from 'react';

export function Dialog02() {
	const [dialogOpen, setDialogOpen] = useState(false);
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-01-button" variant="outline">
						Confirm dialog with icon
					</Button>
				</DialogTrigger>
				<DialogContent>
					<div className="flex flex-col gap-2 max-sm:items-start sm:flex-row sm:gap-4">
						<div className="flex size-9 shrink-0 items-center justify-center rounded-full border">
							<CircleAlertIcon className="size-4" />
						</div>
						<DialogHeader>
							<h2 className="text-lg font-semibold">Are you sure?</h2>
							<DialogDescription>
								Take a moment to review the details provided to ensure you understand the implications.
							</DialogDescription>
						</DialogHeader>
					</div>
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
