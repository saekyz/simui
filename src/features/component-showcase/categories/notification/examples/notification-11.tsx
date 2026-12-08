import { Button } from '@/components/ui/button';
import { TriangleAlertIcon, XIcon } from 'lucide-react';

export function Notification11() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border p-4 shadow-lg">
				<div className="flex gap-2">
					<div className="flex grow gap-3">
						<TriangleAlertIcon className="mt-0.5 size-4 shrink-0 text-amber-500" />
						<div className="flex grow flex-col gap-3">
							<div className="space-y-1">
								<p className="text-sm font-medium">Something requires your action!</p>
								<p className="text-muted-foreground text-sm">
									It conveys that a specific action is needed to resolve or address a situation.
								</p>
							</div>
							<div>
								<Button className="h-8 text-xs" size="sm">
									Learn more
								</Button>
							</div>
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
