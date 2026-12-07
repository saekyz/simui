import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';

export function Notification24() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border p-4 shadow-lg">
				<div className="flex gap-3">
					<div className="flex grow flex-col gap-3">
						<div className="space-y-1">
							<p className="text-sm font-semibold">Updates have been made to your profile</p>
							<p className="text-muted-foreground text-sm">
								Your team has made changes to your company profile since you last logged in.
							</p>
						</div>
						<div className="flex gap-3">
							<button className="text-secondary-foreground h-5 text-xs hover:underline">Dismiss</button>
							<button className="text-primary h-5 text-xs font-bold hover:underline">View changes</button>
						</div>
					</div>
					<Button className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent" variant="ghost">
						<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
					</Button>
				</div>
			</div>
		</div>
	);
}
