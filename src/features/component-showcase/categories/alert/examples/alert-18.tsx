import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { CircleAlertIcon } from 'lucide-react';
import { useState } from 'react';

export function Alert18() {
	const [isDismissed, setIsDismissed] = useState<boolean>(false);
	return (
		<div className="w-full max-w-[550px]">
			{!isDismissed ? (
				<Alert className="flex flex-col gap-3 md:flex-row">
					<span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-red-500/50 text-red-600">
						<CircleAlertIcon className="size-4" />
					</span>
					<div>
						<AlertTitle className="text-sm font-medium">There was a problem with that action</AlertTitle>
						<span className="text-xs">Please try again later. If the problem persists, contact support.</span>
						<div className="mt-2 flex flex-col gap-2 md:flex-row">
							<Button variant="outline" size="xs" onClick={() => setIsDismissed(true)}>
								Dismiss
							</Button>
							<Button size="xs">Learn more</Button>
						</div>
					</div>
				</Alert>
			) : null}
		</div>
	);
}
