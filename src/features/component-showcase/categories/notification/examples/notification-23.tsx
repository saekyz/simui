import { Button } from '@/components/ui/button';
import { BoxIcon, XIcon } from 'lucide-react';

export function Notification23() {
	return (
		<div>
			<div className="bg-background flex max-w-[400px] gap-3 rounded-md border p-4 shadow-lg">
				<div className="flex flex-col gap-3">
					<div className="flex size-9 shrink-0 items-center justify-center rounded-md border">
						<BoxIcon className="size-4 shadow-xs" />
					</div>
					<div className="flex grow flex-col gap-3">
						<div className="space-y-1">
							<p className="text-sm font-semibold">Version 1.4 is now available!</p>
							<p className="text-muted-foreground text-sm">
								This update contains several bug fixes and performance improvements.
							</p>
						</div>
						<div className="flex gap-3">
							<button className="text-secondary-foreground h-5 text-xs hover:underline">Later</button>
							<button className="text-primary h-5 text-xs font-bold hover:underline">Install now</button>
						</div>
					</div>
				</div>
				<Button className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent" variant="ghost">
					<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
				</Button>
			</div>
		</div>
	);
}
