import { Button } from '@/components/ui/button';
import { ArrowRightIcon, TriangleAlertIcon, XIcon } from 'lucide-react';

export function Notification05() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border px-4 py-3 shadow-lg">
				<div className="flex gap-2">
					<div className="flex grow gap-3">
						<TriangleAlertIcon className="mt-0.5 size-4 shrink-0 text-amber-500" />
						<div className="flex grow justify-between gap-12">
							<p className="text-sm">Some information is missing!</p>
							<a className="group flex items-center text-sm font-medium whitespace-nowrap" href="#">
								Link{' '}
								<ArrowRightIcon className="ms-1 -mt-0.5 inline-flex size-4 opacity-60 transition-transform duration-150 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5" />
							</a>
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
