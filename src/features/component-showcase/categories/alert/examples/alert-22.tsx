import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { InfoIcon } from 'lucide-react';

export function Alert22() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="border-blue-500/32 bg-blue-500/4">
				<InfoIcon className="size-4 text-blue-500!" />
				<AlertTitle>Heads up!</AlertTitle>
				<AlertDescription>Describe what can be done about it here.</AlertDescription>
			</Alert>
		</div>
	);
}
