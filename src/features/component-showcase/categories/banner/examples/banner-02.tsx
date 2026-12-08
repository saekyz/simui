import { Button } from '@/components/ui/button';
import { SparklesIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

export function Banner02() {
	const [isVisible, setIsVisible] = useState<boolean>(true);
	function onHideBanner(): void {
		setIsVisible(false);
	}
	return (
		<div className="w-full">
			{isVisible ? (
				<div className="bg-background rounded-md border px-4 py-3 shadow-lg">
					<div className="relative flex gap-2 md:items-center">
						<div className="flex grow flex-col justify-between gap-3 md:flex-row md:items-center">
							<div className="flex items-start gap-2 md:items-center">
								<div className="flex size-8 shrink-0 items-center justify-center rounded-lg border shadow-xs">
									<SparklesIcon className="size-4" />
								</div>
								<div className="flex gap-1.5">
									<span className="text-primary pr-4">
										We use third-party cookies in order to personalize your experience. Read our{' '}
										<a className="text-muted-foreground underline hover:no-underline" href="#">
											Cookie Policy
										</a>
									</span>
								</div>
							</div>
							<div className="relative flex flex-col gap-3 max-md:flex-wrap md:flex-row">
								<Button className="h-8" variant="outline" size="sm">
									Decline
								</Button>
								<Button className="h-8" variant="default" size="sm">
									Allow
								</Button>
							</div>
						</div>
						<Button
							className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent max-md:absolute max-md:right-0"
							variant="ghost"
							size="icon"
							onClick={() => onHideBanner()}>
							<XIcon className="text-primary size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
						</Button>
					</div>
				</div>
			) : null}
		</div>
	);
}
