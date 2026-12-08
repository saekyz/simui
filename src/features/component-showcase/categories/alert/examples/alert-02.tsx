import { Alert, AlertDescription } from '@/components/ui/alert';
import { TriangleAlertIcon } from 'lucide-react';

export function Alert02() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-amber-500/50 py-3 text-amber-600">
				<span className="flex h-5 items-center">
					<TriangleAlertIcon className="size-4 text-amber-500" />
				</span>
				<AlertDescription>Some information is missing</AlertDescription>
			</Alert>
		</div>
	);
}
