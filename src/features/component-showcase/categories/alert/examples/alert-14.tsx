import { Alert, AlertDescription } from '@/components/ui/alert';
import { CircleAlertIcon } from 'lucide-react';

export function Alert14() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-[#AECDF8] bg-[#AECDF8] py-3 text-[#010021] dark:border-[#1e3a8a] dark:bg-[#1e1b4b] dark:text-[#93c5fd]">
				<span className="flex items-center">
					<CircleAlertIcon className="size-4 text-blue-500" />
				</span>
				<AlertDescription>Page information</AlertDescription>
			</Alert>
		</div>
	);
}
