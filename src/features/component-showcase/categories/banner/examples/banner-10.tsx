import { Button } from '@/components/ui/button';
import { MailIcon, XIcon } from 'lucide-react';

export function Banner10() {
	return (
		<div className="w-full">
			<div className="bg-secondary-foreground px-4 py-3">
				<div className="relative flex gap-2 md:items-center">
					<div className="flex grow flex-col justify-between gap-2 md:flex-row md:items-center md:gap-3">
						<div className="flex items-start gap-3 md:items-center">
							<div className="flex size-10 shrink-0 items-center justify-center rounded-lg border shadow-xs md:size-12">
								<MailIcon className="text-primary-foreground size-6" />
							</div>
							<div className="flex flex-col max-md:pr-4">
								<span className="text-primary-foreground font-semibold">
									Stay up to date with the latest news and updates
								</span>
								<span className="text-muted">Subscribe to our newsletter and get the latest updates and news</span>
							</div>
						</div>
						<Button variant="secondary">Subscribe</Button>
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
