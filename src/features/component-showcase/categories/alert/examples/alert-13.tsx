import { Alert, AlertDescription } from '@/components/ui/alert';
import { CircleCheckIcon } from 'lucide-react';

export function Alert13() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-[#9BF4D0] bg-[#9BF4D0] py-3 text-[#002116] dark:border-[#166534] dark:bg-[#14532d] dark:text-[#86efac]">
				<span className="flex items-center">
					<CircleCheckIcon className="size-4 text-green-500" />
				</span>
				<AlertDescription>Completed successfully!</AlertDescription>
			</Alert>
		</div>
	);
}
