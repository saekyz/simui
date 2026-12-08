import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { TriangleAlertIcon } from 'lucide-react';

export function Alert25() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="border-red-500/32 bg-red-500/4">
				<TriangleAlertIcon className="size-4 text-red-500!" />
				<AlertTitle>Heads up!</AlertTitle>
				<AlertDescription>Describe what can be done about it here.</AlertDescription>
			</Alert>
		</div>
	);
}
