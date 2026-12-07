import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';

export function Notification15() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border p-4 shadow-lg">
				<div className="flex gap-2">
					<div className="flex grow flex-col gap-3">
						<div className="space-y-1">
							<p className="text-sm font-medium">We Value Your Privacy 🍪</p>
							<p className="text-muted-foreground text-sm">
								We use cookies to improve your experience, and show personalized content.
							</p>
						</div>
						<div className="flex gap-2">
							<Button className="h-8 text-xs" size="sm">
								Accept
							</Button>
							<Button className="h-8 text-xs" size="sm" variant="outline">
								Decline
							</Button>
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
