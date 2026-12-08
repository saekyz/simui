import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { CircleAlertIcon } from 'lucide-react';
import { useState } from 'react';

export function Alert17() {
	const [isDismissed, setIsDismissed] = useState<boolean>(false);
	return (
		<div className="w-full max-w-[550px]">
			{!isDismissed ? (
				<Alert className="flex flex-col gap-3 md:flex-row">
					<span className="flex size-10 shrink-0 items-center justify-center rounded-md border">
						<CircleAlertIcon className="size-4" />
					</span>
					<div>
						<AlertTitle className="text-sm font-medium">We’ve just released a new feature</AlertTitle>
						<span className="text-xs">Check out our new feature that allows you to add a cover image!</span>
						<div className="mt-2 flex flex-col gap-2 md:flex-row">
							<Button variant="outline" size="xs" onClick={() => setIsDismissed(true)}>
								Dismiss
							</Button>
							<Button size="xs">View changes</Button>
						</div>
					</div>
				</Alert>
			) : null}
		</div>
	);
}
