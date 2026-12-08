import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { UserPlusIcon } from 'lucide-react';
import { useState } from 'react';

export function Dialog27() {
	const [open, setOpen] = useState(false);
	return (
		<div>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Request access</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 sm:max-w-[400px]">
					<div className="flex-1 overflow-y-auto">
						<div className="flex flex-col gap-5">
							<div className="flex size-11 items-center justify-center rounded-lg border shadow-xs">
								<UserPlusIcon className="size-6" />
							</div>
							<div className="flex flex-col gap-1">
								<h2 className="text-lg leading-none font-semibold">Candice has requested edit access</h2>
								<p className="text-muted-foreground text-sm">
									One of your team has requested edit access to your project <strong>Marketing Website Design</strong> .
								</p>
							</div>
							<div className="flex gap-2">
								<Avatar className="border-border/50 size-[42px] border">
									<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
									<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
								</Avatar>
								<div className="flex flex-col text-sm">
									<span className="font-semibold">Mathilde Lewis</span>
									<span className="text-muted-foreground">mathilde@simui.dev</span>
								</div>
							</div>
							<div className="flex justify-end gap-2 pt-3">
								<Button variant="outline" onClick={() => setOpen(false)}>
									Cancel
								</Button>
								<Button onClick={() => setOpen(false)}>Approve</Button>
							</div>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
