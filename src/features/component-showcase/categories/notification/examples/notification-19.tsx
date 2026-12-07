import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';

export function Notification19() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border p-4 shadow-lg">
				<div className="flex gap-3">
					<div className="flex grow flex-col gap-3">
						<div className="relative w-fit items-start">
							<Avatar className="border-border/50 size-10 border">
								<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Alan Cooper" />
								<AvatarFallback className="bg-primary text-primary-foreground">AC</AvatarFallback>
							</Avatar>
							<div className="border-background absolute top-7.5 right-0 size-3 rounded-full border-2 bg-emerald-500" />
						</div>
						<div className="space-y-1">
							<div className="flex gap-1 text-sm font-medium">
								<span>Alan Cooper</span>
								<span className="text-muted-foreground font-normal">• 2 mins ago</span>
							</div>
							<p className="text-muted-foreground text-sm">
								I’ve finished adding my notes. Happy for us to review whenever you’re ready!
							</p>
						</div>
						<div className="flex gap-3">
							<button className="text-secondary-foreground h-5 text-xs hover:underline">Dismiss</button>
							<button className="text-primary h-5 text-xs font-bold hover:underline">Reply</button>
						</div>
					</div>
					<Button
						className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent"
						variant="ghost"
						aria-label="Close notification">
						<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
					</Button>
				</div>
			</div>
		</div>
	);
}
