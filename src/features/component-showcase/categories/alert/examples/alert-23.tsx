import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2Icon } from 'lucide-react';

export function Alert23() {
	return (
		<div className="w-full max-w-[550px]">
			<Alert className="border-emerald-500/32 bg-emerald-500/4">
				<CheckCircle2Icon className="size-4 text-emerald-500!" />
				<AlertTitle>Heads up!</AlertTitle>
				<AlertDescription>Describe what can be done about it here.</AlertDescription>
			</Alert>
		</div>
	);
}
