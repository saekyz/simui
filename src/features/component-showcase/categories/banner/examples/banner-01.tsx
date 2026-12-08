import { Button } from '@/components/ui/button';
import { MailIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

export function Banner01() {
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
							<div className="flex items-center gap-3">
								<div className="flex size-8 items-center justify-center rounded-lg border shadow-xs">
									<MailIcon className="size-4" />
								</div>
								<div className="font-semibold">Stay up to date with the latest news and updates</div>
							</div>
							<div className="flex flex-col gap-2">
								<Button className="h-8" variant="default" size="sm">
									Subscribe
								</Button>
							</div>
						</div>
						<Button
							className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent max-md:absolute max-md:right-0"
							variant="ghost"
							size="icon"
							onClick={() => onHideBanner()}>
							<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
						</Button>
					</div>
				</div>
			) : null}
		</div>
	);
}
