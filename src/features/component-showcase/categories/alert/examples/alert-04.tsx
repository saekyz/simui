import { Alert, AlertDescription } from '@/components/ui/alert';
import { CircleAlertIcon } from 'lucide-react';

export function Alert04() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-red-500/50 py-3 text-red-600">
				<span className="flex h-5 items-center">
					<CircleAlertIcon className="size-4 text-red-500" />
				</span>
				<AlertDescription>An error occurred!</AlertDescription>
			</Alert>
		</div>
	);
}
