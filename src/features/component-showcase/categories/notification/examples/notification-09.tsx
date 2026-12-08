import { Button } from '@/components/ui/button';
import { CircleCheckIcon, XIcon } from 'lucide-react';

export function Notification09() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border px-4 py-3 shadow-lg">
				<div className="flex items-center gap-2">
					<div className="flex grow items-center gap-3">
						<CircleCheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-500" />
						<div className="flex grow items-center justify-between gap-12">
							<p className="text-sm">You‘ve made changes!</p>
							<Button size="sm">Undo</Button>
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
