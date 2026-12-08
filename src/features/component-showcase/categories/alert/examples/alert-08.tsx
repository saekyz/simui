import { Alert, AlertDescription } from '@/components/ui/alert';
import { CircleAlertIcon } from 'lucide-react';

export function Alert08() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-blue-500/50 py-3 text-blue-600">
				<span className="flex h-5 items-center">
					<CircleAlertIcon className="size-4 text-blue-500" />
				</span>
				<AlertDescription>Page information</AlertDescription>
			</Alert>
		</div>
	);
}
