import { Alert, AlertDescription } from '@/components/ui/alert';
import { CircleCheckIcon } from 'lucide-react';

export function Alert06() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-emerald-500/50 py-3 text-emerald-600">
				<span className="flex h-5 items-center">
					<CircleCheckIcon className="size-4 text-emerald-500" />
				</span>
				<AlertDescription>Completed successfully!</AlertDescription>
			</Alert>
		</div>
	);
}
