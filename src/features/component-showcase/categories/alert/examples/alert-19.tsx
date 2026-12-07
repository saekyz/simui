import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function Alert19() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert>
				<AlertTitle>Heads up!</AlertTitle>
				<AlertDescription>Describe what can be done about it here.</AlertDescription>
			</Alert>
		</div>
	);
}
