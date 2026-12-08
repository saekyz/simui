import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';

export function Notification21() {
	return (
		<div>
			<div className="flex">
				<AspectRatio ratio={16 / 3}>
					<img
						className="rounded-r-0 h-[134px] w-50 overflow-hidden rounded-l-md border border-r-0"
						alt="noti-21-background"
						src="/assets/backgrounds/bg-01.jpg"
					/>
				</AspectRatio>
				<div className="bg-background rounded-l-0 z-15 flex max-w-[400px] flex-col gap-4 rounded-r-md border p-4">
					<div className="flex gap-2">
						<div className="flex grow flex-col gap-3">
							<div className="space-y-1">
								<p className="text-sm font-medium">We’ve just released a new update!</p>
								<p className="text-muted-foreground text-sm">
									Check out the all new dashboard view. Pages and exports now load faster.
								</p>
							</div>
						</div>
						<Button className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent" variant="ghost">
							<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
						</Button>
					</div>
					<div className="flex gap-3">
						<button className="text-secondary-foreground h-5 text-xs hover:underline">Dismiss</button>
						<button className="text-primary h-5 text-xs font-bold hover:underline">Changelog</button>
					</div>
				</div>
			</div>
		</div>
	);
}
