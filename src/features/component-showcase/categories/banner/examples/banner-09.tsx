import { Button } from '@/components/ui/button';
import { SparklesIcon, XIcon } from 'lucide-react';

export function Banner09() {
	return (
		<div className="w-full">
			<div className="bg-secondary-foreground px-4 py-3">
				<div className="relative flex gap-2 md:items-center">
					<div className="flex grow flex-col justify-between gap-0.5 md:flex-row md:items-center md:gap-3">
						<div className="flex items-start gap-2 md:items-center">
							<div className="flex size-8 shrink-0 items-center justify-center rounded-lg border shadow-xs">
								<SparklesIcon className="text-primary-foreground size-4" />
							</div>
							<span className="text-primary-foreground max-md:pr-4">
								We use third-party cookies in order to personalize your experience. Read our{' '}
								<a className="text-muted underline hover:no-underline" href="#">
									Cookie Policy
								</a>
							</span>
						</div>
						<div className="relative flex flex-col gap-3 max-md:flex-wrap md:flex-row">
							<Button className="h-8" variant="default" size="sm">
								Decline
							</Button>
							<Button className="h-8" variant="secondary" size="sm">
								Allow
							</Button>
						</div>
					</div>
					<Button
						className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent max-md:absolute max-md:right-0"
						variant="ghost"
						size="icon">
						<XIcon className="text-primary-foreground size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
					</Button>
				</div>
			</div>
		</div>
	);
}
