import { Button } from '@/components/ui/button';
import { RadioIcon, XIcon } from 'lucide-react';

export function Notification17() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border p-4 shadow-lg">
				<div className="flex items-center gap-2">
					<div className="flex size-9 shrink-0 items-center justify-center rounded-full border">
						<RadioIcon className="size-4 opacity-60" />
					</div>
					<div className="flex grow items-center gap-12">
						<div className="space-y-1">
							<p className="text-sm font-medium">Live in 27 hours</p>
							<p className="text-muted-foreground text-xs">November 20 at 8:00 PM.</p>
						</div>
						<Button className="h-8 text-xs" size="sm">
							Notify me
						</Button>
					</div>
					<Button className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent" variant="ghost">
						<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
					</Button>
				</div>
			</div>
		</div>
	);
}
