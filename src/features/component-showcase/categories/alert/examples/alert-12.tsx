import { Alert, AlertDescription } from '@/components/ui/alert';
import { CircleAlertIcon } from 'lucide-react';

export function Alert12() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-[#FFDAD6] bg-[#FFDAD6] py-3 text-[#410002] dark:border-[#7f1d1d] dark:bg-[#450a0a] dark:text-[#fca5a5]">
				<span className="flex items-center">
					<CircleAlertIcon className="size-4 text-red-500" />
				</span>
				<AlertDescription>An error occurred!</AlertDescription>
			</Alert>
		</div>
	);
}
