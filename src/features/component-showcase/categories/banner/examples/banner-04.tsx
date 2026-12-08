import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';
import { useState } from 'react';

export function Banner04() {
	const [isVisible, setIsVisible] = useState<boolean>(true);
	function onHideBanner(): void {
		setIsVisible(false);
	}
	return (
		<div className="w-full">
			{isVisible ? (
				<div className="bg-background rounded-md border px-4 py-3 shadow-lg">
					<div className="relative flex gap-2 md:items-center">
						<div className="flex grow flex-col justify-center gap-0.5 md:flex-row md:items-center md:gap-3">
							<span className="text-primary font-semibold">We’ve just launched a new feature!</span>
							<span className="text-muted-foreground">
								Check out the{' '}
								<a className="underline hover:no-underline" href="#">
									new dashboard
								</a>
							</span>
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
