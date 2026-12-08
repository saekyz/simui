import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MailIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

export function Banner03() {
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
							<div className="flex items-start gap-3 md:items-center">
								<div className="flex size-10 shrink-0 items-center justify-center rounded-lg border shadow-xs md:size-12">
									<MailIcon className="size-6" />
								</div>
								<div className="flex flex-col">
									<p className="text-primary font-semibold">Stay up to date with the latest news and updates</p>
									<p className="text-muted-foreground">
										Subscribe to our newsletter and get the latest updates and news
									</p>
								</div>
							</div>
							<div className="flex gap-3 max-md:flex-col max-md:flex-wrap">
								<Input placeholder="Enter your email" />
								<Button>Subscribe</Button>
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
