import { Alert, AlertDescription } from '@/components/ui/alert';
import { TriangleAlertIcon } from 'lucide-react';

export function Alert11() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3 border-[#F7E380] bg-[#F7E380] py-3 text-[#211B00] dark:border-[#713f12] dark:bg-[#422006] dark:text-[#fbbf24]">
				<span className="flex items-center">
					<TriangleAlertIcon className="size-4 text-amber-500" />
				</span>
				<AlertDescription>Some information is missing</AlertDescription>
			</Alert>
		</div>
	);
}
