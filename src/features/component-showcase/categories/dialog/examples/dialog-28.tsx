import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';

export function Dialog28() {
	const [open, setOpen] = useState(false);
	return (
		<div>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Member accepted</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 p-0 sm:max-w-[400px]">
					<div className="flex-1 overflow-y-auto">
						<div className="flex items-end justify-center -space-x-3.5 px-6 pt-6">
							<Avatar className="border-background size-[50px] border">
								<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Mathilde Lewis" />
								<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
							</Avatar>
							<Avatar className="border-background z-10 size-[58px] border">
								<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
								<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
							</Avatar>
							<Avatar className="border-background size-[50px] border">
								<AvatarImage src="/assets/avatars/jessica-lambert.png" alt="Mathilde Lewis" />
								<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
							</Avatar>
						</div>
						<div className="flex flex-col gap-0.5 border-b px-6 pt-6 pb-8 text-center">
							<p className="text-md font-semibold">You've been added to the team</p>
							<p className="text-muted-foreground text-sm">
								Thanks for accepting the invitation to join the team. You can now access all the features and
								functionality of the app.
							</p>
						</div>
						<DialogFooter className="bg-muted/50 mt-6 flex gap-2 px-6 pb-6">
							<Button className="sm:flex-1" variant="outline" onClick={() => setOpen(false)}>
								Cancel
							</Button>
							<Button className="sm:flex-1" onClick={() => setOpen(false)}>
								Get started
							</Button>
						</DialogFooter>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
