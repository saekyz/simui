import { Button } from '@/components/ui/button';
import { CircleAlertIcon, XIcon } from 'lucide-react';

export function Notification12() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border p-4 shadow-lg">
				<div className="flex gap-2">
					<div className="flex grow gap-3">
						<CircleAlertIcon className="mt-0.5 size-4 shrink-0 text-red-500" />
						<div className="flex grow flex-col gap-3">
							<div className="space-y-1">
								<p className="text-sm font-medium">We couldn‘t complete your request!</p>
								<p className="text-muted-foreground text-sm">
									It indicates that an issue has prevented the processing of the request.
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
