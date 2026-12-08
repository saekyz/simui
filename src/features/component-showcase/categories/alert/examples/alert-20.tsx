import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { InfoIcon } from 'lucide-react';

export function Alert20() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert>
				<InfoIcon className="size-4" />
				<AlertTitle>Heads up!</AlertTitle>
				<AlertDescription>Describe what can be done about it here.</AlertDescription>
			</Alert>
		</div>
	);
}
