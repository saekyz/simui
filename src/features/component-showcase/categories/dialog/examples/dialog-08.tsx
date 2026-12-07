import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CircleAlertIcon } from 'lucide-react';
import { useState } from 'react';

export function Dialog08() {
	const [projectName, setProjectName] = useState<string>('Sim UI');
	const [inputValue, setInputValue] = useState<string>('');
	const [dialogOpen, setDialogOpen] = useState(false);
	const isDisabled = inputValue !== projectName;
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-08-button" variant="outline">
						Delete project
					</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[400px]">
					<div className="flex flex-col items-center gap-2">
						<div className="flex size-9 shrink-0 items-center justify-center rounded-full border">
							<CircleAlertIcon className="size-4" />
						</div>
						<DialogHeader>
							<h2 className="text-center text-lg font-semibold">Final confirmation</h2>
							<DialogDescription className="text-center">
								This action cannot be undone. To confirm, please enter the project name{' '}
								<span className="text-primary font-semibold">{projectName}.</span>
							</DialogDescription>
						</DialogHeader>
					</div>
					<div className="flex flex-col gap-2">
						<Label className="w-full" htmlFor="dialog08Input">
							Project name
						</Label>
						<Input
							className="h-9 w-full"
							type="text"
							placeholder="Type Sim UI to confirm"
							id="dialog08Input"
							ngModel={inputValue}
							onChange={(e) => {
								const event = e.target.value;
								setInputValue(event);
							}}
						/>
					</div>
					<DialogFooter className="flex-row">
						<Button className="flex-1" variant="outline" onClick={() => closeDialog()}>
							Cancel
						</Button>
						<Button className="flex-1" type="submit" disabled={isDisabled} onClick={() => closeDialog()}>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
