import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CircleAlertIcon } from 'lucide-react';

export function Alert15() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="flex gap-3">
				<span className="pt-0.5">
					<CircleAlertIcon className="size-4 text-red-500" />
				</span>
				<div>
					<AlertTitle className="text-sm font-medium">Password does not meet requirements:</AlertTitle>
					<AlertDescription className="text-muted-foreground list-inside list-disc text-sm">
						<li>Minimum 8 characters</li>
						<li>Include a special character</li>
					</AlertDescription>
				</div>
			</Alert>
		</div>
	);
}
