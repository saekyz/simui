import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { CircleAlertIcon, XIcon } from 'lucide-react';

export function Notification04() {
	return (
		<div>
			<Alert className="bg-background flex gap-3 py-3 shadow-lg">
				<span className="flex items-center">
					<CircleAlertIcon className="size-4 text-blue-500" />
				</span>
				<AlertDescription className="grow">Just a quick note!</AlertDescription>
				<Button className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent" variant="ghost">
					<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
				</Button>
			</Alert>
		</div>
	);
}
