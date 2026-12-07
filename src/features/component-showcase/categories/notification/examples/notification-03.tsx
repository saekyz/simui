import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { CircleCheckIcon, XIcon } from 'lucide-react';

export function Notification03() {
	return (
		<div>
			<Alert className="bg-background flex gap-3 py-3 shadow-lg">
				<span className="flex items-center">
					<CircleCheckIcon className="size-4 text-emerald-500" />
				</span>
				<AlertDescription className="grow">Completed successfully!</AlertDescription>
				<Button className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent" variant="ghost">
					<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
				</Button>
			</Alert>
		</div>
	);
}
