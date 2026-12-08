import { Alert, AlertDescription } from '@/components/ui/alert';
import { TriangleAlertIcon } from 'lucide-react';

export function Alert01() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 py-3">
				<span className="flex h-5 items-center justify-center">
					<TriangleAlertIcon className="size-4 text-amber-500" />
				</span>
				<AlertDescription>Some information is missing</AlertDescription>
			</Alert>
		</div>
	);
}
