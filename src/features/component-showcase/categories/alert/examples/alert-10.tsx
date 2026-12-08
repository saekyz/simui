import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowRightIcon, TriangleAlertIcon } from 'lucide-react';

export function Alert10() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-amber-500/50 py-3 text-amber-600">
				<span className="flex items-center">
					<TriangleAlertIcon className="size-4 text-amber-500" />
				</span>
				<div className="flex flex-1 justify-between">
					<AlertDescription>Some information is missing</AlertDescription>
					<div className="group flex cursor-pointer items-center gap-1">
						<span className="text-sm font-medium">Check now</span>
						<ArrowRightIcon className="ms-1 size-4 transition-transform duration-150 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5" />
					</div>
				</div>
			</Alert>
		</div>
	);
}
