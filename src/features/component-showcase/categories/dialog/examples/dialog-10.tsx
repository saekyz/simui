import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTrigger,
} from '@/components/ui/dialog';
import { inputClass } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Dialog10() {
	const [dialogOpen, setDialogOpen] = useState(false);
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Feedback</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[400px]">
					<DialogHeader>
						<h2 className="mb-0 text-lg font-semibold">Send us feedback</h2>
						<DialogDescription>
							Watch{' '}
							<a className="text-primary hover:underline" href="#">
								tutorials
							</a>{' '}
							, read Sim UI's{' '}
							<a className="text-primary hover:underline" href="#">
								documentation
							</a>{' '}
							, or join our{' '}
							<a className="text-primary hover:underline" href="#">
								Discord
							</a>{' '}
							for community help.
						</DialogDescription>
					</DialogHeader>
					<textarea className={cn(inputClass, 'min-h-20')} type="text" placeholder="How can we improve Sim UI?" />
					<DialogFooter>
						<Button size="sm" type="submit" onClick={() => closeDialog()}>
							Send feedback
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
