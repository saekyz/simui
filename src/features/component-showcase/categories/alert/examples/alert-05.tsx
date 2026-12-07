import { Alert, AlertDescription } from '@/components/ui/alert';
import { CircleCheckIcon } from 'lucide-react';

export function Alert05() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 py-3">
				<span className="flex h-5 items-center">
					<CircleCheckIcon className="size-4 text-emerald-500" />
				</span>
				<AlertDescription>Completed successfully!</AlertDescription>
			</Alert>
		</div>
	);
}
