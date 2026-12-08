import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { InfoIcon } from 'lucide-react';

export function Alert21() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert>
				<InfoIcon className="size-4" />
				<AlertTitle>Heads up!</AlertTitle>
				<AlertDescription>Describe what can be done about it here.</AlertDescription>
				<AlertAction>
					<Button size="xs" variant="ghost">
						Dismiss
					</Button>
					<Button size="xs">Ok</Button>
				</AlertAction>
			</Alert>
		</div>
	);
}
