import { Button } from '@/components/ui/button';
import { CircleCheckIcon, XIcon } from 'lucide-react';

export function Notification10() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border px-4 py-3 shadow-lg">
				<div className="flex gap-2">
					<div className="flex grow gap-3">
						<CircleCheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-500" />
						<div className="flex grow justify-between gap-12">
							<p className="text-sm">Message sent</p>
							<div className="text-sm whitespace-nowrap">
								<button className="text-sm font-medium hover:underline">View</button>
								<span className="text-muted-foreground mx-1">·</span>
								<button className="text-sm font-medium hover:underline">Undo</button>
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
